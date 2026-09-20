import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Copy, Download, Check, RefreshCw, Eye, Volume2 } from 'lucide-react';
import { createWorker } from 'tesseract.js';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { SpeechService } from '../services/speechService';
import { useTranslation } from '../context/TranslationContext';
import { useToast } from '../context/ToastContext';
import { copyToClipboard, downloadFile } from '../utils/formatters';
import { reconstructOcrLayout, translateStructuredLines, StructuredLine } from '../utils/ocrLayout';

export const ImageTranslatorPage: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [structuredLines, setStructuredLines] = useState<StructuredLine[]>([]);
  const [targetLang, setTargetLang] = useState('es');
  const [detectedSourceLang, setDetectedSourceLang] = useState('auto');
  const [isScanning, setIsScanning] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const { addTranslation } = useTranslation();
  const { addToast } = useToast();

  const handleSpeak = async (text: string, lang: string, label: string) => {
    const clean = (text || '').trim();
    if (!clean) {
      addToast(`No ${label} available to play audio.`, 'warning');
      return;
    }
    const result = await SpeechService.speak(clean, lang);
    if (!result.success) {
      addToast(result.message, 'warning');
    } else {
      addToast(result.message, 'info');
    }
  };

  const handleImageUpload = (file: File) => {
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!file.type.startsWith('image/') && !validTypes.includes(file.type)) {
      addToast('Please upload a valid image file (PNG, JPG, JPEG, WEBP)', 'error');
      return;
    }
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    processOcr(file);
  };

  const processOcr = async (file: File) => {
    setIsScanning(true);
    setOcrProgress(10);
    try {
      const worker = await createWorker('eng');
      setOcrProgress(40);
      const ret = await worker.recognize(file, {}, { blocks: true });
      setOcrProgress(80);
      await worker.terminate();

      // Reconstruct OCR layout preserving lines, list items, indentation and paragraph spacing
      const layoutResult = reconstructOcrLayout(ret.data);
      const ocrFormatted = layoutResult.formattedOcrText || (ret.data && ret.data.text ? ret.data.text.trim() : '');

      setOcrProgress(90);

      if (!ocrFormatted) {
        addToast('No readable text could be extracted from this image. Please try a clearer image.', 'warning');
        setExtractedText('');
        setTranslatedText('');
        setStructuredLines([]);
        return;
      }

      setStructuredLines(layoutResult.lines);
      setExtractedText(ocrFormatted);

      // Translate line-by-line while preserving structural alignment
      const translationResult = await translateStructuredLines(
        layoutResult.lines,
        detectedSourceLang === 'auto' ? 'auto' : detectedSourceLang,
        targetLang
      );

      setTranslatedText(translationResult.formattedTranslatedText);
      const resolvedSource = translationResult.detectedSourceLang || 'auto';
      setDetectedSourceLang(resolvedSource);

      addTranslation({
        sourceText: ocrFormatted,
        translatedText: translationResult.formattedTranslatedText,
        sourceLang: resolvedSource,
        targetLang,
        category: 'image',
      });

      setOcrProgress(100);
      addToast('OCR text structured & translated successfully!', 'success');
    } catch (err) {
      console.warn('Tesseract OCR error:', err);
      addToast('OCR scanning failed. Please upload a clearer image file.', 'error');
    } finally {
      setIsScanning(false);
    }
  };

  const handleTranslateNewLang = async (lang: string) => {
    setTargetLang(lang);
    const cleanText = extractedText.trim();
    if (!cleanText) return;
    setIsScanning(true);
    try {
      let linesToTranslate = structuredLines;

      if (linesToTranslate.length === 0) {
        const rawLines = cleanText.split(/\r?\n/);
        linesToTranslate = rawLines.map((line, idx) => {
          const trimmed = line.trim();
          const isListItem = /^(\d+[\.\)]|\-|\*|•|[a-zA-Z][\.\)])\s+/.test(trimmed);
          const indentSpaces = (line.match(/^[\t ]+/) || [''])[0].length;
          return {
            id: `line-${idx}`,
            text: line,
            rawText: trimmed,
            indentSpaces,
            isListItem,
            isParagraphBreakBefore: false,
            bbox: { x0: 0, y0: idx * 20, x1: 500, y1: (idx + 1) * 20 },
            confidence: 90
          };
        });
      }

      const translationResult = await translateStructuredLines(
        linesToTranslate,
        detectedSourceLang === 'auto' ? 'auto' : detectedSourceLang,
        lang
      );

      setTranslatedText(translationResult.formattedTranslatedText);
      const resolvedSource = translationResult.detectedSourceLang || detectedSourceLang || 'auto';
      setDetectedSourceLang(resolvedSource);

      addTranslation({
        sourceText: cleanText,
        translatedText: translationResult.formattedTranslatedText,
        sourceLang: resolvedSource,
        targetLang: lang,
        category: 'image',
      });
      addToast(`Translated to ${lang.toUpperCase()}`, 'success');
    } catch {
      addToast('Failed to translate to new language.', 'error');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
          <ImageIcon className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
          Image OCR Translator
        </h1>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
          Upload any image (PNG, JPG, JPEG, WEBP) to extract structured text with layout preservation and generate line-aligned translations.
        </p>
      </div>

      {/* Upload Dropzone or Split Viewer */}
      {!imagePreview ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              handleImageUpload(e.dataTransfer.files[0]);
            }
          }}
          className="border-2 border-dashed border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] rounded-3xl p-14 text-center bg-[#FFFFFF] dark:bg-[#2D221E] transition-all cursor-pointer space-y-4 shadow-[0_8px_24px_rgba(80,55,40,0.06)]"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] mx-auto flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238]">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#2B2521] dark:text-[#F8F2EB]">Drag & Drop Image Here</h3>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Supports PNG, JPG, JPEG, WEBP up to 25MB</p>
          </div>
          <input
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp"
            id="imageInput"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleImageUpload(e.target.files[0]);
              }
            }}
          />
          <label
            htmlFor="imageInput"
            className="inline-block px-7 py-3 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold cursor-pointer shadow-[0_4px_16px_rgba(143,87,63,0.25)] transition-colors"
          >
            Browse Image File
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-[#FFFFFF] dark:bg-[#2D221E] p-4 rounded-2xl border border-[#E4D9CE] dark:border-[#594238] shadow-sm">
            <div className="w-48">
              <LanguageSelector selectedCode={targetLang} onSelect={handleTranslateNewLang} label="Translate To" />
            </div>
            <button
              onClick={() => {
                setImagePreview(null);
                setImageFile(null);
                setExtractedText('');
                setTranslatedText('');
                setStructuredLines([]);
                setDetectedSourceLang('auto');
              }}
              className="px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F5F1EA] text-[#3A2A24] border border-[#D8C8BC] dark:bg-[#2D221E] dark:text-[#F8F2EB] dark:border-[#594238] dark:hover:bg-[#382A24] text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Upload Different Image</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Image Preview Card */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <div className="flex items-center justify-between text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">
                <span className="flex items-center space-x-1.5">
                  <Eye className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                  <span>Original Image View</span>
                </span>
                <span className="text-[10px] text-[#8F573F] dark:text-[#C58D70] bg-[#F2E5DC] dark:bg-[#382A24] px-2.5 py-0.5 rounded border border-[#E4D9CE] dark:border-[#594238] font-semibold">
                  OCR Region Active
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-[#FAF8F4] dark:bg-[#211A17] flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238] min-h-[320px]">
                <img src={imagePreview} alt="OCR Source" className="max-h-96 w-full object-contain" />
                <div className="absolute top-1/3 left-10 right-10 bottom-1/3 border-2 border-dashed border-[#8F573F] bg-[#8F573F]/10 rounded-lg pointer-events-none flex items-center justify-center">
                  <span className="text-[10px] bg-[#2B2521]/90 text-white px-2 py-0.5 rounded font-mono">
                    Tesseract Scan Region
                  </span>
                </div>
              </div>
            </div>

            {/* Extracted Text */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col justify-between space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <div className="flex items-center justify-between text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">
                <span className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                  <span>Extracted Text (OCR)</span>
                </span>
                <button
                  onClick={() => handleSpeak(extractedText, detectedSourceLang === 'auto' ? 'en' : detectedSourceLang, 'OCR extracted text')}
                  className="p-1 text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
                  title="Listen extracted text"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={extractedText}
                onChange={(e) => setExtractedText(e.target.value)}
                style={{ whiteSpace: 'pre-wrap' }}
                placeholder="Structured OCR text will appear here..."
                className="w-full h-80 p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] text-xs dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F] resize-none leading-relaxed whitespace-pre-wrap font-sans"
              />
            </div>

            {/* Translated Output */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col justify-between space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <div className="flex items-center justify-between text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">
                <span className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                  <span>Translated Result</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSpeak(translatedText, targetLang, 'translated text')}
                    className="p-1 text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
                    title="Play Audio"
                  >
                    <Volume2 className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                  </button>
                  <button
                    onClick={async () => {
                      await copyToClipboard(translatedText);
                      setIsCopied(true);
                      addToast('Translation copied to clipboard!', 'success');
                      setTimeout(() => setIsCopied(false), 2000);
                    }}
                    className="p-1 text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
                    title="Copy Translation"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => downloadFile(translatedText, 'ocr-translation.txt')}
                    className="p-1 text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
                    title="Download TXT"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                style={{ whiteSpace: 'pre-wrap' }}
                className="w-full h-80 p-3.5 rounded-xl bg-[#F5F1EA] border border-[#E4D9CE] text-xs text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] overflow-y-auto leading-relaxed whitespace-pre-wrap font-sans font-medium"
              >
                {isScanning ? (
                  <div className="h-full flex items-center justify-center text-[#756B63] dark:text-[#D6C6BA] text-xs space-x-2">
                    <Sparkles className="w-4 h-4 animate-spin text-[#8F573F] dark:text-[#C58D70]" />
                    <span>Processing OCR layout & translation ({ocrProgress}%)...</span>
                  </div>
                ) : (
                  translatedText || (
                    <span className="text-[#8A7D73] dark:text-[#B9A79B] italic font-normal">Translated lines will appear here in matching layout...</span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

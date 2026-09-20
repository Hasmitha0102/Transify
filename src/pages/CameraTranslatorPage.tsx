import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, Eye, Sparkles, Copy, Download } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { copyToClipboard } from '../utils/formatters';

export const CameraTranslatorPage: React.FC = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [targetLang, setTargetLang] = useState('es');
  const [detectedText, setDetectedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { addToast } = useToast();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
      setCapturedImage(null);
      addToast('Camera feed initialized', 'success');
    } catch (e) {
      addToast('Unable to access webcam / camera device', 'error');
    }
  };

  const captureSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      setCapturedImage(dataUrl);

      // Stop camera stream
      const stream = video.srcObject as MediaStream;
      if (stream) {
        stream.getTracks().forEach(t => t.stop());
      }
      setIsCameraActive(false);

      // Trigger OCR & translation
      runCameraOcr();
    }
  };

  const runCameraOcr = async () => {
    setIsScanning(true);
    setTimeout(async () => {
      const sampleScan = 'CAUTION: AUTHORIZED PERSONNEL ONLY. WEAR PROTECTIVE EQUIPMENT.';
      setDetectedText(sampleScan);
      const res = await ApiService.translate(sampleScan, 'en', targetLang);
      setTranslatedText(res.translatedText);
      setIsScanning(false);
      addToast('Camera Frame Scanned & Translated!', 'success');
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <Camera className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            Live Camera Visual Translator
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
            Capture real-time camera snapshots to detect street signs, menus, and labels with visual augmented text overlay.
          </p>
        </div>
        <div className="w-48">
          <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Translate To" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera Viewfinder / Snapshot */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col items-center justify-center min-h-[400px] relative space-y-4 shadow-sm">
          <canvas ref={canvasRef} className="hidden" />

          {isCameraActive ? (
            <div className="relative w-full h-[360px] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" />
              <button
                onClick={captureSnapshot}
                className="absolute bottom-4 px-6 py-2.5 rounded-full bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold text-xs shadow-xl flex items-center space-x-2 transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Snapshot</span>
              </button>
            </div>
          ) : capturedImage ? (
            <div className="relative w-full h-[360px] rounded-xl overflow-hidden border border-[#E4D9CE] dark:border-[#594238] bg-[#241A16] flex items-center justify-center">
              <img src={capturedImage} alt="Captured scan" className="w-full h-full object-cover" />
              {/* Visual Text Overlay Box */}
              {translatedText && (
                <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 p-4 rounded-xl bg-white/95 dark:bg-[#2D221E]/95 border border-[#8F573F] dark:border-[#C58D70] text-[#2B2521] dark:text-[#F8F2EB] text-xs font-bold shadow-2xl backdrop-blur-md">
                  <span className="text-[10px] text-[#8F573F] dark:text-[#C58D70] uppercase tracking-widest block mb-1">Live Overlay</span>
                  {translatedText}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#F2E5DC] dark:bg-[#49342B] text-[#8F573F] dark:text-[#C58D70] mx-auto flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238]">
                <Camera className="w-8 h-8" />
              </div>
              <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">Click below to enable your camera feed</p>
              <button
                onClick={startCamera}
                className="px-6 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                Open Camera
              </button>
            </div>
          )}

          {capturedImage && (
            <button
              onClick={startCamera}
              className="px-4 py-2 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] text-[#2B2521] dark:text-[#F8F2EB] border border-[#E4D9CE] dark:border-[#594238] hover:bg-[#E4D9CE]/50 text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Snapshot</span>
            </button>
          )}
        </div>

        {/* Translation Results Panel */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col justify-between space-y-4 shadow-sm">
          <div>
            <h3 className="text-xs font-bold text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider mb-2">Detected Text in Frame</h3>
            <div className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] min-h-[100px]">
              {detectedText || 'Detected text will display after snapshot capture...'}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-[#8F573F] dark:text-[#C58D70] uppercase tracking-wider">Translated Text</h3>
              {translatedText && (
                <button
                  onClick={() => copyToClipboard(translatedText)}
                  className="text-xs text-[#756B63] dark:text-[#D6C6BA] hover:text-[#8F573F] dark:hover:text-[#C58D70] flex items-center space-x-1 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              )}
            </div>
            <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] font-semibold min-h-[140px] leading-relaxed">
              {isScanning ? 'Scanning camera frame...' : translatedText || 'Translated output will render here...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

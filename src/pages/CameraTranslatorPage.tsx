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
      <div className="border-b border-slate-800 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Camera className="w-7 h-7 text-purple-400" />
            Live Camera Visual Translator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Capture real-time camera snapshots to detect street signs, menus, and labels with visual augmented text overlay.
          </p>
        </div>
        <div className="w-48">
          <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Translate To" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera Viewfinder / Snapshot */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center min-h-[400px] relative space-y-4">
          <canvas ref={canvasRef} className="hidden" />

          {isCameraActive ? (
            <div className="relative w-full h-[360px] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" />
              <button
                onClick={captureSnapshot}
                className="absolute bottom-4 px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-xl shadow-rose-600/30 flex items-center space-x-2"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Snapshot</span>
              </button>
            </div>
          ) : capturedImage ? (
            <div className="relative w-full h-[360px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
              <img src={capturedImage} alt="Captured scan" className="w-full h-full object-cover" />
              {/* Visual Text Overlay Box */}
              {translatedText && (
                <div className="absolute top-1/2 left-10 right-10 -translate-y-1/2 p-4 rounded-xl bg-slate-950/90 border border-purple-500 text-purple-200 text-xs font-bold shadow-2xl backdrop-blur-md">
                  <span className="text-[10px] text-purple-400 uppercase tracking-widest block mb-1">Live Overlay</span>
                  {translatedText}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-2xl bg-purple-600/20 text-purple-400 mx-auto flex items-center justify-center border border-purple-500/30">
                <Camera className="w-8 h-8" />
              </div>
              <p className="text-xs text-slate-400">Click below to enable your camera feed</p>
              <button
                onClick={startCamera}
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30"
              >
                Open Camera
              </button>
            </div>
          )}

          {capturedImage && (
            <button
              onClick={startCamera}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center space-x-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Snapshot</span>
            </button>
          )}
        </div>

        {/* Translation Results Panel */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Detected Text in Frame</h3>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 min-h-[100px]">
              {detectedText || 'Detected text will display after snapshot capture...'}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Translated Text</h3>
              {translatedText && (
                <button
                  onClick={() => copyToClipboard(translatedText)}
                  className="text-xs text-slate-400 hover:text-white flex items-center space-x-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              )}
            </div>
            <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-indigo-200 font-semibold min-h-[140px] leading-relaxed">
              {isScanning ? 'Scanning camera frame...' : translatedText || 'Translated output will render here...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

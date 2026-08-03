import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  Type,
  Image as ImageIcon,
  Mic,
  History as HistoryIcon,
  Globe,
  Zap,
  GraduationCap
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../utils/languages';

export const LandingPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [demoText, setDemoText] = useState('Artificial intelligence is unlocking seamless multilingual communication.');
  const [demoTarget, setDemoTarget] = useState('es');
  const [demoResult, setDemoResult] = useState('La inteligencia artificial está desbloqueando una comunicación multilingüe fluida.');

  const handleDemoTranslate = () => {
    const outputs: Record<string, string> = {
      es: 'La inteligencia artificial está desbloqueando una comunicación multilingüe fluida.',
      fr: "L'intelligence artificielle débloque une communication multilingue transparente.",
      de: 'Künstliche Intelligenz ermöglicht eine nahtlose mehrsprachige Kommunikation.',
      ja: '人工知能はシームレスな多言語コミュニケーションを解き放ちます。',
      zh: '人工智能正在开启无缝的多语言交流。'
    };
    setDemoResult(outputs[demoTarget] || `[${demoTarget.toUpperCase()}] ${demoText}`);
  };

  const featureCards = [
    { title: 'Text Translation', desc: 'Neural AI text translation with grammar refinement, tone polishing, and instant summaries.', icon: Type, color: 'from-indigo-500 to-purple-500', path: '/translate' },
    { title: 'Image Translation', desc: 'Upload PNG/JPG/WEBP images to extract text with Tesseract OCR and generate accuracy translations.', icon: ImageIcon, color: 'from-blue-500 to-cyan-500', path: '/image' },
    { title: 'Voice Translation', desc: 'Microphone speech recognition with Web Speech API, Google translation, and Text-To-Speech playback.', icon: Mic, color: 'from-amber-500 to-orange-500', path: '/voice' },
    { title: 'Translation History', desc: 'Comprehensive vault storing text, image, and voice translations with search, filtering, and favorites.', icon: HistoryIcon, color: 'from-rose-500 to-pink-500', path: '/history' },
    { title: '50+ Languages', desc: 'Complete global language coverage with country flags, native script names, and auto language detection.', icon: Globe, color: 'from-emerald-500 to-teal-500', path: '/translate' },
    { title: 'Fast & Secure Translation', desc: 'Lightweight, ultra-fast response times powered by JWT auth and secure MongoDB data encryption.', icon: Zap, color: 'from-purple-500 to-indigo-500', path: '/translate' }
  ];

  const faqs = [
    { q: 'Which AI engines power Translify?', a: 'Translify combines Google Translate API, Tesseract OCR, and Web Speech API for maximum translation accuracy.' },
    { q: 'Is there a limit on image OCR uploads?', a: 'You can upload images up to 25MB in PNG, JPG, JPEG, or WEBP format for instant OCR text extraction.' },
    { q: 'How are translation records stored?', a: 'All text, image, and voice translation records are automatically saved to your encrypted translation history vault.' },
    { q: 'Can I change my default target language?', a: 'Yes! You can set your preferred application language during first login or update it anytime under Profile & Settings.' }
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-pink-500/30 blur-[120px] rounded-full -z-10" />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-8 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Translify Platform • Neural Multilingual Intelligence</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight"
        >
          Break Any Language Barrier <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            With Intelligence
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed"
        >
          Instant text, OCR image, speech, and voice translation in 50+ languages powered by Google Translate API and Web Speech synthesis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/translate"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm hover:opacity-95 shadow-xl shadow-indigo-600/30 flex items-center justify-center space-x-2 group"
          >
            <span>Start Text Translation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/voice"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center space-x-2"
          >
            <Mic className="w-4 h-4 text-amber-400" />
            <span>Try Voice Translator</span>
          </Link>
        </motion.div>

        {/* Live Interactive Demo Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-2xl backdrop-blur-xl text-left space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 text-xs font-mono text-slate-400">Translify Live Interactive Demo</span>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={demoTarget}
                onChange={(e) => setDemoTarget(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-indigo-400 font-semibold focus:outline-none"
              >
                <option value="es">Spanish 🇪🇸</option>
                <option value="fr">French 🇫🇷</option>
                <option value="de">German 🇩🇪</option>
                <option value="ja">Japanese 🇯🇵</option>
                <option value="zh">Chinese 🇨🇳</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Source (English)</label>
              <textarea
                value={demoText}
                onChange={(e) => setDemoText(e.target.value)}
                className="w-full h-28 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">AI Output</label>
              <div className="w-full h-28 p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-indigo-200 font-medium overflow-y-auto">
                {demoResult}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleDemoTranslate}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-indigo-600/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Translate Now</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Modern Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Modern Core Capabilities</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Powerful AI Features Built for You</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all group backdrop-blur-md flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${f.color} flex items-center justify-center shadow-lg mb-5 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
                <Link
                  to={f.path}
                  className="mt-6 inline-flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors"
                >
                  <span>Explore Feature</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 50+ Languages Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-900/40 py-16 rounded-3xl border border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h3 className="text-2xl font-bold text-white">50+ Supported World Languages</h3>
          <p className="text-xs text-slate-400 mt-2">Neural translation, audio synthesis, and speech recognition available across major global dialects.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {SUPPORTED_LANGUAGES.slice(1, 17).map((lang) => (
            <div key={lang.code} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center space-x-2 text-xs text-slate-200">
              <span className="text-lg">{lang.flag}</span>
              <span className="font-medium truncate">{lang.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Got Questions?</h2>
          <h3 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-white hover:text-indigo-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === index && (
                <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

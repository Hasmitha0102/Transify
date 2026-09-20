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
  Zap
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
    {
      title: 'Text Translation',
      desc: 'Neural AI text translation with grammar refinement, tone polishing, and instant summaries.',
      icon: Type,
      path: '/translate'
    },
    {
      title: 'Image Translation',
      desc: 'Upload PNG/JPG/WEBP images to extract text with Tesseract OCR and generate accuracy translations.',
      icon: ImageIcon,
      path: '/image'
    },
    {
      title: 'Voice Translation',
      desc: 'Microphone speech recognition with Web Speech API, Google translation, and Text-To-Speech playback.',
      icon: Mic,
      path: '/voice'
    },
    {
      title: 'Translation History',
      desc: 'Comprehensive vault storing text, image, and voice translations with search, filtering, and favorites.',
      icon: HistoryIcon,
      path: '/history'
    },
    {
      title: '50+ Languages',
      desc: 'Complete global language coverage with country flags, native script names, and auto language detection.',
      icon: Globe,
      path: '/translate'
    },
    {
      title: 'Fast & Secure Translation',
      desc: 'Lightweight, ultra-fast response times powered by JWT auth and secure MongoDB data encryption.',
      icon: Zap,
      path: '/translate'
    }
  ];

  const faqs = [
    { q: 'Which AI engines power Translify?', a: 'Translify combines Google Translate API, Tesseract OCR, and Web Speech API for maximum translation accuracy.' },
    { q: 'Is there a limit on image OCR uploads?', a: 'You can upload images up to 25MB in PNG, JPG, JPEG, or WEBP format for instant OCR text extraction.' },
    { q: 'How are translation records stored?', a: 'All text, image, and voice translation records are automatically saved to your encrypted translation history vault in MongoDB.' },
    { q: 'Can I change my default target language?', a: 'Yes! You can set your preferred application language during first login or update it anytime under Profile & Settings.' }
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden bg-[var(--bg)] transition-colors">
      {/* Hero Section */}
      <section className="relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Subtle Warm Backdrop Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#F2E5DC]/50 dark:bg-[#382A24]/40 blur-[140px] rounded-full -z-10 pointer-events-none" />

        {/* Small Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#F2E5DC] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-[#8F573F] dark:text-[#C58D70] text-xs font-bold tracking-wider uppercase mb-8 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" />
          <span>TRANSLATE WITHOUT LANGUAGE BARRIERS</span>
        </motion.div>

        {/* Modern Clean Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#2B2521] dark:text-[#F8F2EB] leading-[1.12] max-w-4xl mx-auto"
        >
          Translate without <br />
          <span className="text-[#8F573F] dark:text-[#C58D70]">language barriers.</span>
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-[#756B63] dark:text-[#D6C6BA] max-w-2xl mx-auto leading-relaxed"
        >
          Instant text, OCR image, speech, and voice translation in 50+ languages powered by Google Translate API and Web Speech synthesis.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/translate"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-[#FFFFFF] font-bold text-sm shadow-[0_4px_16px_rgba(143,87,63,0.25)] flex items-center justify-center space-x-2 transition-all group"
          >
            <span>Start Translation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/voice"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#3A2A24] dark:text-[#F8F2EB] font-semibold text-sm flex items-center justify-center space-x-2 shadow-sm transition-all"
          >
            <Mic className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            <span>Try Voice Translator</span>
          </Link>
        </motion.div>

        {/* Large Warm White Translation Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-14 max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] shadow-[0_8px_24px_rgba(80,55,40,0.06)] text-left space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E4D9CE] dark:border-[#594238] pb-3.5">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#8F573F]" />
              <span className="w-3 h-3 rounded-full bg-[#D9B8A5]" />
              <span className="w-3 h-3 rounded-full bg-[#8F573F]" />
              <span className="ml-2 text-xs font-semibold text-[#2B2521] dark:text-[#F8F2EB]">Translify Live Interactive Demo</span>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={demoTarget}
                onChange={(e) => setDemoTarget(e.target.value)}
                className="bg-[#FFFFFF] dark:bg-[#382A24] border border-[#D8C8BC] dark:border-[#594238] rounded-lg px-3 py-1 text-xs text-[#2B2521] dark:text-[#F8F2EB] font-semibold focus:outline-none"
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
              <label className="text-[10px] uppercase font-bold text-[#5A4C44] dark:text-[#D6C6BA] block mb-1.5 tracking-wider">Source (English)</label>
              <textarea
                value={demoText}
                onChange={(e) => setDemoText(e.target.value)}
                className="w-full h-28 p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F] resize-none leading-relaxed"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-[#5A4C44] dark:text-[#D6C6BA] block mb-1.5 tracking-wider">AI Output</label>
              <div className="w-full h-28 p-3 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] font-medium overflow-y-auto leading-relaxed">
                {demoResult}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              onClick={handleDemoTranslate}
              className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-[#FFFFFF] text-xs font-semibold flex items-center space-x-2 shadow-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Translate Now</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Core Feature Cards Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#8F573F] dark:text-[#C58D70] mb-2">Modern Core Capabilities</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Powerful AI Features Built for You</h3>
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
                className="p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] shadow-[0_4px_16px_rgba(80,55,40,0.04)] hover:shadow-[0_12px_32px_rgba(80,55,40,0.08)] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] flex items-center justify-center mb-5 group-hover:bg-[#8F573F] group-hover:text-white transition-all shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-[#2B2521] dark:text-[#F8F2EB] mb-2">{f.title}</h4>
                  <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] leading-relaxed">{f.desc}</p>
                </div>
                <Link
                  to={f.path}
                  className="mt-6 inline-flex items-center text-xs font-bold text-[#8F573F] dark:text-[#C58D70] group-hover:text-[#7A4935] dark:group-hover:text-[#D5A084] transition-colors"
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] dark:bg-[#2D221E] p-8 sm:p-12 rounded-2xl border border-[#E4D9CE] dark:border-[#594238] shadow-[0_8px_24px_rgba(80,55,40,0.04)]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-[#2B2521] dark:text-[#F8F2EB]">50+ Supported World Languages</h3>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-2">Neural translation, audio synthesis, and speech recognition available across major global dialects.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {SUPPORTED_LANGUAGES.slice(1, 17).map((lang) => (
              <div key={lang.code} className="p-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] flex items-center space-x-2 text-xs text-[#2B2521] dark:text-[#F8F2EB]">
                <span className="text-lg">{lang.flag}</span>
                <span className="font-semibold truncate">{lang.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#8F573F] dark:text-[#C58D70] mb-2">Got Questions?</h2>
          <h3 className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] overflow-hidden shadow-sm">
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB] hover:text-[#8F573F] dark:hover:text-[#C58D70] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === index && (
                <div className="px-5 pb-5 text-xs text-[#756B63] dark:text-[#D6C6BA] leading-relaxed border-t border-[#E4D9CE] dark:border-[#594238] pt-3">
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

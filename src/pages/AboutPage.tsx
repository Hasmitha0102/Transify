import React from 'react';
import { Globe, Cpu, Layers, Code } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const techStack = [
    { name: 'React 19', desc: 'Frontend UI framework', icon: Code },
    { name: 'TypeScript', desc: 'Strict type safety', icon: Code },
    { name: 'Tailwind CSS', desc: 'Modern responsive utility system', icon: Layers },
    { name: 'Framer Motion', desc: 'Fluid micro-animations', icon: Layers },
    { name: 'Node.js & Express', desc: 'REST API backend server', icon: Cpu },
    { name: 'MongoDB & Mongoose', desc: 'Document database persistence', icon: Cpu },
    { name: 'Google Translate API', desc: 'Neural translation engine', icon: Globe },
    { name: 'Tesseract.js OCR', desc: 'Visual text extraction', icon: Globe }
  ];

  const roadmap = [
    { phase: 'Phase 1', title: 'Neural Text & OCR Engine', status: 'Completed', desc: 'Text translation in 50+ languages with Tesseract OCR extraction.' },
    { phase: 'Phase 2', title: 'Web Speech STT/TTS Integration', status: 'Completed', desc: 'Real-time microphone speech recognition and voice synthesis playback.' },
    { phase: 'Phase 3', title: 'MongoDB User & Vault Sync', status: 'Completed', desc: 'JWT user authentication, SVG avatar selector, and encrypted history vault.' },
    { phase: 'Phase 4', title: 'UI Interface Localization', status: 'Completed', desc: 'Dynamic interface localization according to user preferred language.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Hero Mission */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-4 py-1.5 rounded-full bg-[#F2E5DC] text-[#3A2A24] dark:bg-[#382A24] dark:text-[#F8F2EB] border border-[#E4D9CE] dark:border-[#594238] text-xs font-bold uppercase tracking-wider">
          Our Mission
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Empowering Seamless Global Understanding</h1>
        <p className="text-sm text-[#756B63] dark:text-[#D6C6BA] leading-relaxed">
          Translify was created as a modern Web Development platform to eliminate global language barriers. Combining neural translation APIs, speech recognition, optical character recognition, and clean user profile management, Translify delivers fast and accurate translations across 50+ languages.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-[#2B2521] dark:text-[#F8F2EB]">State-of-the-Art Technology Stack</h2>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Built with modern web technologies, React, TypeScript, Express, and MongoDB.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techStack.map((tech) => {
            const Icon = tech.icon;
            return (
              <div key={tech.name} className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex items-center space-x-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
                <div className="p-3 rounded-xl bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB]">{tech.name}</h4>
                  <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA]">{tech.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Roadmap */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-[#2B2521] dark:text-[#F8F2EB]">Project Development Milestones</h2>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Completed major project implementation stages.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmap.map((item) => (
            <div key={item.title} className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 relative shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
              <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-lg border bg-[#F2E5DC] text-[#3A2A24] border-[#E4D9CE] dark:bg-[#382A24] dark:text-[#F8F2EB] dark:border-[#594238]">
                {item.status}
              </span>
              <span className="block text-xs font-mono text-[#756B63] dark:text-[#D6C6BA]">{item.phase}</span>
              <h4 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB]">{item.title}</h4>
              <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

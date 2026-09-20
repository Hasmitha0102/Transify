import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Type,
  Image as ImageIcon,
  FileText,
  Mic,
  Users,
  Camera,
  Globe,
  Subtitles,
  GraduationCap,
  History,
  LayoutDashboard,
  Settings,
  X
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const commands = [
    { name: 'AI Text Translator', path: '/translate', icon: Type, cat: 'Translators' },
    { name: 'Image OCR Translator', path: '/image', icon: ImageIcon, cat: 'Translators' },
    { name: 'PDF Translator', path: '/pdf', icon: FileText, cat: 'Translators' },
    { name: 'Document Translator', path: '/document', icon: FileText, cat: 'Translators' },
    { name: 'Voice Translator', path: '/voice', icon: Mic, cat: 'Translators' },
    { name: 'Live Conversation Mode', path: '/conversation', icon: Users, cat: 'Translators' },
    { name: 'Camera Live Translator', path: '/camera', icon: Camera, cat: 'Translators' },
    { name: 'Website Translator', path: '/website', icon: Globe, cat: 'Translators' },
    { name: 'Subtitle Studio (SRT/VTT)', path: '/subtitle', icon: Subtitles, cat: 'Translators' },
    { name: 'Language Learning Hub', path: '/learn', icon: GraduationCap, cat: 'Learning' },
    { name: 'Translation History', path: '/history', icon: History, cat: 'User' },
    { name: 'User Dashboard', path: '/dashboard', icon: LayoutDashboard, cat: 'User' },
    { name: 'App Settings & API Keys', path: '/settings', icon: Settings, cat: 'User' },
  ];

  const filtered = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) || cmd.cat.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] rounded-2xl shadow-[0_16px_48px_rgba(80,55,40,0.16)] overflow-hidden"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-[#E4D9CE] dark:border-[#594238]">
            <Search className="w-5 h-5 text-[#8F573F] dark:text-[#C58D70] mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search feature..."
              autoFocus
              className="w-full bg-transparent text-sm text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none"
            />
            <button onClick={onClose} className="p-1 text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB]">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#756B63] dark:text-[#D6C6BA]">
                No matching feature found.
              </div>
            ) : (
              filtered.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.path}
                    onClick={() => {
                      navigate(cmd.path);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#2B2521] dark:text-[#F8F2EB] transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] group-hover:bg-[#8F573F] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold">{cmd.name}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#FAF8F4] dark:bg-[#211A17] text-[#756B63] dark:text-[#D6C6BA] font-mono border border-[#E4D9CE] dark:border-[#594238]">
                      {cmd.cat}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="px-4 py-2 border-t border-[#E4D9CE] dark:border-[#594238] bg-[#FAF8F4] dark:bg-[#211A17] text-[10px] text-[#756B63] dark:text-[#D6C6BA] flex justify-between">
            <span>Navigation Shortcut</span>
            <span className="font-mono">ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

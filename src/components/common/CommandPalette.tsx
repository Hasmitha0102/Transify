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
        else {
          // Open handled by parent listener
        }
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
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3 border-b border-slate-800">
            <Search className="w-5 h-5 text-indigo-400 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search feature..."
              autoFocus
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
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
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-indigo-600/20 text-slate-300 hover:text-white transition-all text-left group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold">{cmd.name}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                      {cmd.cat}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="px-4 py-2 border-t border-slate-800 bg-slate-950 text-[10px] text-slate-500 flex justify-between">
            <span>Navigation Shortcut</span>
            <span className="font-mono">ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

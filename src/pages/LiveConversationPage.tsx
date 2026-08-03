import React, { useState } from 'react';
import { Users, Mic, Volume2, Sparkles, Send } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { SpeechService } from '../services/speechService';
import { ApiService } from '../services/api';
import { useToast } from '../context/ToastContext';

interface MessageItem {
  id: string;
  speaker: 'A' | 'B';
  originalText: string;
  translatedText: string;
  time: string;
}

export const LiveConversationPage: React.FC = () => {
  const [langA, setLangA] = useState('en');
  const [langB, setLangB] = useState('es');
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');

  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: '1',
      speaker: 'A',
      originalText: 'Hello! I am excited to meet you in Madrid.',
      translatedText: '¡Hola! Estoy emocionado de conocerte en Madrid.',
      time: '10:42 AM'
    },
    {
      id: '2',
      speaker: 'B',
      originalText: '¡Encantado! ¿Cómo estuvo tu vuelo?',
      translatedText: 'Delighted! How was your flight?',
      time: '10:43 AM'
    }
  ]);

  const { addToast } = useToast();

  const handleSendMessage = async (speaker: 'A' | 'B', text: string) => {
    if (!text.trim()) return;
    const srcLang = speaker === 'A' ? langA : langB;
    const tgtLang = speaker === 'A' ? langB : langA;

    const res = await ApiService.translate(text, srcLang, tgtLang);

    const newMessage: MessageItem = {
      id: 'msg_' + Date.now(),
      speaker,
      originalText: text,
      translatedText: res.translatedText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    if (speaker === 'A') setInputA('');
    else setInputB('');

    // Auto play audio
    SpeechService.speak(res.translatedText, tgtLang);
    addToast(`Playing audio in ${tgtLang.toUpperCase()}`, 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Users className="w-7 h-7 text-rose-400" />
            Live Conversation Interpreter
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Split-screen dual-mic translation mode for real-time face-to-face dialogues.
          </p>
        </div>
      </div>

      {/* Language Pickers Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-3">
          <span className="w-3 h-3 rounded-full bg-indigo-500" />
          <div className="w-full">
            <LanguageSelector selectedCode={langA} onSelect={setLangA} label="Person A Language" />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <div className="w-full">
            <LanguageSelector selectedCode={langB} onSelect={setLangB} label="Person B Language" />
          </div>
        </div>
      </div>

      {/* Live Stream Timeline */}
      <div className="h-[380px] p-6 rounded-2xl bg-slate-900/60 border border-slate-800 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-lg ${
              msg.speaker === 'A' ? 'mr-auto items-start' : 'ml-auto items-end'
            }`}
          >
            <div className="flex items-center space-x-2 text-[10px] text-slate-500 mb-1">
              <span className={`font-bold uppercase ${msg.speaker === 'A' ? 'text-indigo-400' : 'text-rose-400'}`}>
                Person {msg.speaker}
              </span>
              <span>•</span>
              <span>{msg.time}</span>
            </div>

            <div
              className={`p-4 rounded-2xl text-xs space-y-1 ${
                msg.speaker === 'A'
                  ? 'bg-indigo-950/40 border border-indigo-500/30 text-indigo-100 rounded-tl-none'
                  : 'bg-rose-950/40 border border-rose-500/30 text-rose-100 rounded-tr-none'
              }`}
            >
              <p className="font-semibold">{msg.originalText}</p>
              <p className="opacity-80 italic flex items-center justify-between border-t border-white/10 pt-1">
                <span>{msg.translatedText}</span>
                <button
                  onClick={() => SpeechService.speak(msg.translatedText, msg.speaker === 'A' ? langB : langA)}
                  className="ml-2 text-white/80 hover:text-white"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Split Screen Speakers Input */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Person A Mic Box */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-indigo-500/40 space-y-3">
          <span className="text-xs font-bold text-indigo-400">Person A Speaker Box</span>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={inputA}
              onChange={(e) => setInputA(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('A', inputA)}
              placeholder="Person A message..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
            <button
              onClick={() => handleSendMessage('A', inputA)}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Person B Mic Box */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-rose-500/40 space-y-3">
          <span className="text-xs font-bold text-rose-400">Person B Speaker Box</span>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={inputB}
              onChange={(e) => setInputB(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('B', inputB)}
              placeholder="Person B message..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
            <button
              onClick={() => handleSendMessage('B', inputB)}
              className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

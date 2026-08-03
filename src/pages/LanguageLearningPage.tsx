import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, Flame, Volume2, RotateCcw, Check, Zap, Sparkles, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SpeechService } from '../services/speechService';
import { FlashCard, QuizQuestion } from '../types';
import { useToast } from '../context/ToastContext';

export const LanguageLearningPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz' | 'wordOfDay'>('wordOfDay');
  const [xp, setXp] = useState(340);
  const [streak, setStreak] = useState(5);

  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const { addToast } = useToast();

  const flashcards: FlashCard[] = [
    {
      id: 'fc1',
      word: 'Éphémère',
      translation: 'Ephemeral / Short-lived',
      phonetic: '/e.fe.mɛʁ/',
      language: 'French 🇫🇷',
      exampleSentence: 'La beauté des fleurs de cerisier est éphémère.',
      exampleTranslation: 'The beauty of cherry blossoms is short-lived.',
      difficulty: 'medium'
    },
    {
      id: 'fc2',
      word: 'Serendipidad',
      translation: 'Serendipity',
      phonetic: '/se.ren.di.pi.ðað/',
      language: 'Spanish 🇪🇸',
      exampleSentence: 'Descubrir este lugar fue pura serendipidad.',
      exampleTranslation: 'Discovering this place was pure serendipity.',
      difficulty: 'easy'
    },
    {
      id: 'fc3',
      word: 'Komorebi (木漏れ日)',
      translation: 'Sunlight filtering through trees',
      phonetic: '/ko-mo-reh-bee/',
      language: 'Japanese 🇯🇵',
      exampleSentence: '森の中で木漏れ日を楽しんだ。',
      exampleTranslation: 'I enjoyed the sunlight filtering through the trees in the forest.',
      difficulty: 'hard'
    }
  ];

  const quizQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      question: 'What is the Spanish translation for "AI-powered translation"?',
      options: ['Traducción impulsada por IA', 'Cerveza fría por favor', 'Calculadora de viajes', 'Vuelo directo internacional'],
      correctAnswer: 'Traducción impulsada por IA',
      explanation: '"Traducción impulsada por IA" directly accurately translates AI-powered translation.'
    },
    {
      id: 'q2',
      question: 'Which French word means "Thank you very much"?',
      options: ['Bonjour', 'Merci beaucoup', 'S\'il vous plaît', 'Au revoir'],
      correctAnswer: 'Merci beaucoup',
      explanation: '"Merci beaucoup" means thank you very much.'
    }
  ];

  const handleQuizAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const current = quizQuestions[quizIndex];
    if (option === current.correctAnswer) {
      setScore(prev => prev + 1);
      setXp(prev => prev + 50);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      addToast('+50 XP Earned! Correct answer!', 'success');
    } else {
      addToast('Incorrect. Review explanation.', 'error');
    }
  };

  const nextQuizQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      addToast(`Quiz Complete! Final Score: ${score + (selectedAnswer === quizQuestions[quizIndex].correctAnswer ? 1 : 0)} / ${quizQuestions.length}`, 'success');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & XP Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 p-6 rounded-3xl border border-slate-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-emerald-400" />
            Language Learning Hub
          </h1>
          <p className="text-xs text-slate-400 mt-1">Master vocabulary, practice pronunciation, and earn daily challenge XP badges.</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>{streak} Day Streak!</span>
          </div>

          <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold">
            <Trophy className="w-4 h-4" />
            <span>{xp} XP Earned</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center space-x-2 border-b border-slate-800 pb-4">
        <button
          onClick={() => setActiveTab('wordOfDay')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'wordOfDay' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Word of the Day
        </button>
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'flashcards' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Interactive Flashcards
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'quiz' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Gamified Quiz
        </button>
      </div>

      {/* Tab 1: Word of the Day */}
      {activeTab === 'wordOfDay' && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] uppercase font-bold tracking-widest">
            Word of the Day • French 🇫🇷
          </span>

          <div>
            <h2 className="text-4xl font-extrabold text-white">Éphémère</h2>
            <p className="text-sm text-slate-400 mt-1">/e.fe.mɛʁ/ • Adjective</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2">
            <span className="font-bold text-indigo-400 uppercase tracking-wider text-[10px]">Meaning</span>
            <p className="text-slate-200 text-sm font-semibold">Ephemeral; lasting for a very short time.</p>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-left space-y-1">
            <span className="font-bold text-indigo-400 text-[10px] uppercase tracking-wider">Example Usage</span>
            <p className="text-indigo-200 italic font-medium">"La beauté des fleurs de cerisier est éphémère."</p>
            <p className="text-slate-400 text-[11px]">Translation: The beauty of cherry blossoms is short-lived.</p>
          </div>

          <button
            onClick={() => SpeechService.speak('Éphémère', 'fr')}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center space-x-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>Listen Pronunciation</span>
          </button>
        </div>
      )}

      {/* Tab 2: Flashcards */}
      {activeTab === 'flashcards' && (
        <div className="max-w-md mx-auto space-y-6 text-center">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-80 rounded-3xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border-2 border-indigo-500/40 p-8 flex flex-col justify-between cursor-pointer shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="flex justify-between items-center text-xs text-indigo-400 font-bold">
              <span>{flashcards[flashcardIndex].language}</span>
              <span>Card {flashcardIndex + 1} / {flashcards.length}</span>
            </div>

            <div className="py-6">
              {!isFlipped ? (
                <div>
                  <h3 className="text-3xl font-extrabold text-white">{flashcards[flashcardIndex].word}</h3>
                  <p className="text-xs text-slate-400 mt-2 font-mono">{flashcards[flashcardIndex].phonetic}</p>
                  <p className="text-[10px] text-indigo-400 mt-4 uppercase tracking-widest font-bold">(Click card to reveal translation)</p>
                </div>
              ) : (
                <div>
                  <h3 className="text-2xl font-extrabold text-emerald-400">{flashcards[flashcardIndex].translation}</h3>
                  <p className="text-xs text-slate-300 italic mt-4">"{flashcards[flashcardIndex].exampleSentence}"</p>
                  <p className="text-[11px] text-slate-400 mt-1">{flashcards[flashcardIndex].exampleTranslation}</p>
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  SpeechService.speak(flashcards[flashcardIndex].word, 'fr');
                }}
                className="p-2 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 hover:text-white"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => {
                setFlashcardIndex(prev => (prev > 0 ? prev - 1 : flashcards.length - 1));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300"
            >
              Previous Card
            </button>
            <button
              onClick={() => {
                setFlashcardIndex(prev => (prev < flashcards.length - 1 ? prev + 1 : 0));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/30"
            >
              Next Card
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="max-w-xl mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400">
            <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
            <span className="text-emerald-400">Score: {score}</span>
          </div>

          <h3 className="text-lg font-bold text-white">{quizQuestions[quizIndex].question}</h3>

          <div className="space-y-3">
            {quizQuestions[quizIndex].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleQuizAnswer(option)}
                className={`w-full p-4 rounded-2xl text-xs font-semibold text-left transition-all border ${
                  isAnswered
                    ? option === quizQuestions[quizIndex].correctAnswer
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                      : option === selectedAnswer
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                    : 'bg-slate-950 border-slate-800 hover:border-indigo-500 text-slate-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {isAnswered && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <span className="font-bold text-indigo-400 block uppercase tracking-wider text-[10px]">Explanation</span>
              <p className="text-slate-300">{quizQuestions[quizIndex].explanation}</p>
              <button
                onClick={nextQuizQuestion}
                className="mt-3 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
              >
                Continue Next Question
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

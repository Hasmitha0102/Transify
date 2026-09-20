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
      <div className="flex flex-col md:flex-row items-center justify-between bg-white dark:bg-[#2D221E] p-6 rounded-3xl border border-[#E4D9CE] dark:border-[#594238] gap-4 shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-[#8F573F] dark:text-[#C58D70]" />
            Language Learning Hub
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Master vocabulary, practice pronunciation, and earn daily challenge XP badges.</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#F2E5DC] dark:bg-[#49342B] border border-[#E4D9CE] dark:border-[#594238] text-[#8F573F] dark:text-[#C58D70] text-xs font-bold">
            <Flame className="w-4 h-4 fill-[#8F573F] text-[#8F573F] dark:fill-[#C58D70] dark:text-[#C58D70]" />
            <span>{streak} Day Streak!</span>
          </div>

          <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-[#2B2521] dark:text-[#F8F2EB] text-xs font-bold">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>{xp} XP Earned</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center space-x-2 border-b border-[#E4D9CE] dark:border-[#594238] pb-4">
        <button
          onClick={() => setActiveTab('wordOfDay')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'wordOfDay'
              ? 'bg-[#8F573F] text-white shadow-sm'
              : 'bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]'
          }`}
        >
          Word of the Day
        </button>
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'flashcards'
              ? 'bg-[#8F573F] text-white shadow-sm'
              : 'bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]'
          }`}
        >
          Interactive Flashcards
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-[#8F573F] text-white shadow-sm'
              : 'bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]'
          }`}
        >
          Gamified Quiz
        </button>
      </div>

      {/* Tab 1: Word of the Day */}
      {activeTab === 'wordOfDay' && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-center space-y-6 shadow-sm">
          <span className="px-3 py-1 rounded-full bg-[#F2E5DC] dark:bg-[#49342B] text-[#8F573F] dark:text-[#C58D70] border border-[#E4D9CE] dark:border-[#594238] text-[10px] uppercase font-bold tracking-widest inline-block">
            Word of the Day • French 🇫🇷
          </span>

          <div>
            <h2 className="text-4xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Éphémère</h2>
            <p className="text-sm text-[#756B63] dark:text-[#D6C6BA] mt-1">/e.fe.mɛʁ/ • Adjective</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-xs space-y-2">
            <span className="font-bold text-[#8F573F] dark:text-[#C58D70] uppercase tracking-wider text-[10px] block">Meaning</span>
            <p className="text-[#2B2521] dark:text-[#F8F2EB] text-sm font-semibold">Ephemeral; lasting for a very short time.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F2E5DC]/50 dark:bg-[#49342B]/60 border border-[#E4D9CE] dark:border-[#594238] text-xs text-left space-y-1">
            <span className="font-bold text-[#8F573F] dark:text-[#C58D70] text-[10px] uppercase tracking-wider block">Example Usage</span>
            <p className="text-[#2B2521] dark:text-[#F8F2EB] italic font-medium">"La beauté des fleurs de cerisier est éphémère."</p>
            <p className="text-[#756B63] dark:text-[#D6C6BA] text-[11px]">Translation: The beauty of cherry blossoms is short-lived.</p>
          </div>

          <button
            onClick={async () => {
              const res = await SpeechService.speak('Éphémère', 'fr');
              if (!res.success) {
                addToast(res.message, 'warning');
              }
            }}
            className="px-6 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold inline-flex items-center space-x-2 cursor-pointer transition-colors shadow-sm"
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
            className="w-full h-80 rounded-3xl bg-white dark:bg-[#2D221E] border-2 border-[#E4D9CE] dark:border-[#594238] p-8 flex flex-col justify-between cursor-pointer shadow-md transition-all transform hover:scale-[1.02]"
          >
            <div className="flex justify-between items-center text-xs text-[#8F573F] dark:text-[#C58D70] font-bold">
              <span>{flashcards[flashcardIndex].language}</span>
              <span>Card {flashcardIndex + 1} / {flashcards.length}</span>
            </div>

            <div className="py-6">
              {!isFlipped ? (
                <div>
                  <h3 className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">{flashcards[flashcardIndex].word}</h3>
                  <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-2 font-mono">{flashcards[flashcardIndex].phonetic}</p>
                  <p className="text-[10px] text-[#8F573F] dark:text-[#C58D70] mt-4 uppercase tracking-widest font-bold">(Click card to reveal translation)</p>
                </div>
              ) : (
                <div>
                  <h3 className="text-2xl font-extrabold text-[#8F573F] dark:text-[#C58D70]">{flashcards[flashcardIndex].translation}</h3>
                  <p className="text-xs text-[#2B2521] dark:text-[#F8F2EB] italic mt-4">"{flashcards[flashcardIndex].exampleSentence}"</p>
                  <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA] mt-1">{flashcards[flashcardIndex].exampleTranslation}</p>
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  const cardLang = flashcards[flashcardIndex].id === 'fc1' ? 'fr' : flashcards[flashcardIndex].id === 'fc2' ? 'es' : 'ja';
                  const res = await SpeechService.speak(flashcards[flashcardIndex].word, cardLang);
                  if (!res.success) {
                    addToast(res.message, 'warning');
                  }
                }}
                className="p-2.5 rounded-full bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-[#8F573F] dark:text-[#C58D70] hover:bg-[#8F573F] hover:text-white transition-colors"
                title="Listen Pronunciation"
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
              className="px-4 py-2 rounded-xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] transition-colors"
            >
              Previous Card
            </button>
            <button
              onClick={() => {
                setFlashcardIndex(prev => (prev < flashcards.length - 1 ? prev + 1 : 0));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-xs font-bold text-white shadow-sm transition-colors"
            >
              Next Card
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-bold text-[#756B63] dark:text-[#D6C6BA]">
            <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
            <span className="text-[#8F573F] dark:text-[#C58D70] font-bold">Score: {score}</span>
          </div>

          <h3 className="text-lg font-bold text-[#2B2521] dark:text-[#F8F2EB]">{quizQuestions[quizIndex].question}</h3>

          <div className="space-y-3">
            {quizQuestions[quizIndex].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleQuizAnswer(option)}
                className={`w-full p-4 rounded-2xl text-xs font-semibold text-left transition-all border ${
                  isAnswered
                    ? option === quizQuestions[quizIndex].correctAnswer
                      ? 'bg-[#F2E5DC] dark:bg-[#49342B] border-[#8F573F] dark:border-[#C58D70] text-[#8F573F] dark:text-[#C58D70]'
                      : option === selectedAnswer
                      ? 'bg-rose-100 border-rose-400 text-rose-800'
                      : 'bg-[#F5F1EA] dark:bg-[#382A24] border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA]'
                    : 'bg-[#F5F1EA] dark:bg-[#382A24] border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] text-[#2B2521] dark:text-[#F8F2EB]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {isAnswered && (
            <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] text-xs space-y-2">
              <span className="font-bold text-[#8F573F] dark:text-[#C58D70] block uppercase tracking-wider text-[10px]">Explanation</span>
              <p className="text-[#2B2521] dark:text-[#F8F2EB]">{quizQuestions[quizIndex].explanation}</p>
              <button
                onClick={nextQuizQuestion}
                className="mt-3 w-full py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold transition-colors shadow-sm"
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

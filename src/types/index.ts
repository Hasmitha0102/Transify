export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export type SmartToolType = 'grammar' | 'tone' | 'rewrite' | 'summarize';

export type ToneType = 'formal' | 'casual' | 'executive' | 'academic' | 'friendly' | 'poetic';

export interface TranslationRecord {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: string;
  category: 'text' | 'image' | 'pdf' | 'document' | 'voice' | 'conversation' | 'camera' | 'website' | 'subtitle';
  isFavorite: boolean;
  notes?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  mobileNumber?: string;
  villageCity?: string;
  preferredLanguage?: string;
  avatarId?: string;
  avatarUrl?: string;
  isFirstLogin?: boolean;
  joinedDate?: string;
  role: 'user' | 'admin';
  tier: 'Free' | 'Pro' | 'Enterprise';
  wordsTranslated: number;
  imagesProcessed: number;
  voiceMinutes: number;
  documentsProcessed: number;
  apiKey?: string;
}

export interface SubtitleSegment {
  id: number;
  startTime: string;
  endTime: string;
  originalText: string;
  translatedText: string;
}

export interface FlashCard {
  id: string;
  word: string;
  translation: string;
  phonetic: string;
  language: string;
  exampleSentence: string;
  exampleTranslation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export interface AdminAnalytics {
  totalUsers: number;
  activeSubscribers: number;
  monthlyRevenue: number;
  apiRequestsToday: number;
  serverStatus: string;
  recentUsers: { id: string; name: string; email: string; plan: string; status: string }[];
}

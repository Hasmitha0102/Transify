// Web Speech Synthesis & Recognition Service
import {
  speakText,
  stopSpeech,
  getAvailableVoices,
  BCP47_LANGUAGE_MAP,
  SpeechResult
} from '../utils/speech';

export type { SpeechResult };

export class SpeechService {
  /**
   * Speak text in the given language using centralized TTS engine.
   * Resolves with SpeechResult indicating success or why voice is unavailable.
   */
  static async speak(text: string, langCode: string, rate = 1.0, pitch = 1.0): Promise<SpeechResult> {
    return speakText(text, langCode, { rate, pitch });
  }

  /**
   * Stop any currently ongoing speech playback
   */
  static stop(): void {
    stopSpeech();
  }

  /**
   * Fetch currently available voices asynchronously
   */
  static async getVoices(): Promise<SpeechSynthesisVoice[]> {
    return getAvailableVoices();
  }

  /**
   * Check if speech recognition is supported in this browser
   */
  static isSpeechRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  }

  /**
   * Create a Web Speech Recognition instance
   */
  static createRecognition(
    langCode: string,
    onResult: (text: string) => void,
    onError?: (err: any) => void
  ): any {
    if (!this.isSpeechRecognitionSupported()) return null;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    const cleanCode = (langCode === 'auto' ? 'en' : langCode || 'en').toLowerCase().trim();
    const primaryBcp47 = (BCP47_LANGUAGE_MAP[cleanCode] && BCP47_LANGUAGE_MAP[cleanCode][0]) || 'en-US';
    recognition.lang = primaryBcp47;

    recognition.onresult = (event: any) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      onResult(currentTranscript);
    };

    if (onError) {
      recognition.onerror = onError;
    }

    return recognition;
  }
}

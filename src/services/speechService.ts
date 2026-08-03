// Web Speech Synthesis & Recognition Service

export class SpeechService {
  private static synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

  static speak(text: string, langCode: string, rate = 1.0, pitch = 1.0): void {
    if (!this.synth) return;

    this.synth.cancel(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = pitch;

    // Try to match exact language voice
    const voices = this.synth.getVoices();
    const matchedVoice = voices.find(v => v.lang.startsWith(langCode));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    } else {
      utterance.lang = langCode;
    }

    this.synth.speak(utterance);
  }

  static stop(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  static isSpeechRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  }

  static createRecognition(langCode: string, onResult: (text: string) => void, onError?: (err: any) => void): any {
    if (!this.isSpeechRecognitionSupported()) return null;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = langCode === 'auto' ? 'en-US' : langCode;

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

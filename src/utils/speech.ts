/**
 * Centralized Text-To-Speech (TTS) & Speech Synthesis Utility
 * Provides robust BCP-47 language matching, async voice loading, queue cancellation,
 * and device voice availability detection without falling back to unrelated voices.
 */

export interface SpeechResult {
  success: boolean;
  reason?: 'unsupported' | 'empty_text' | 'voice_unavailable' | 'speech_error';
  message: string;
  voiceName?: string;
  lang?: string;
}

// Map application language codes to prioritized BCP-47 speech tags
export const BCP47_LANGUAGE_MAP: Record<string, string[]> = {
  // Indian Languages
  te: ['te-IN', 'te'],             // Telugu
  hi: ['hi-IN', 'hi'],             // Hindi
  ta: ['ta-IN', 'ta-LK', 'ta'],    // Tamil
  kn: ['kn-IN', 'kn'],             // Kannada
  ml: ['ml-IN', 'ml'],             // Malayalam
  bn: ['bn-IN', 'bn-BD', 'bn'],    // Bengali
  mr: ['mr-IN', 'mr'],             // Marathi
  gu: ['gu-IN', 'gu'],             // Gujarati
  pa: ['pa-IN', 'pa'],             // Punjabi
  ur: ['ur-IN', 'ur-PK', 'ur'],    // Urdu

  // Global Languages
  en: ['en-US', 'en-IN', 'en-GB', 'en-AU', 'en-CA', 'en'],
  es: ['es-ES', 'es-MX', 'es-US', 'es'],
  fr: ['fr-FR', 'fr-CA', 'fr'],
  de: ['de-DE', 'de-AT', 'de-CH', 'de'],
  ja: ['ja-JP', 'ja'],
  zh: ['zh-CN', 'zh-SG', 'zh'],
  'zh-TW': ['zh-TW', 'zh-HK', 'zh'],
  ar: ['ar-SA', 'ar-AE', 'ar-EG', 'ar'],
  ru: ['ru-RU', 'ru'],
  pt: ['pt-BR', 'pt-PT', 'pt'],
  it: ['it-IT', 'it'],
  ko: ['ko-KR', 'ko'],
  nl: ['nl-NL', 'nl-BE', 'nl'],
  pl: ['pl-PL', 'pl'],
  tr: ['tr-TR', 'tr'],
  uk: ['uk-UA', 'uk'],
  vi: ['vi-VN', 'vi'],
  th: ['th-TH', 'th'],
  sv: ['sv-SE', 'sv'],
  el: ['el-GR', 'el'],
  he: ['he-IL', 'he'],
  id: ['id-ID', 'id'],
  cs: ['cs-CZ', 'cs'],
  ro: ['ro-RO', 'ro'],
  hu: ['hu-HU', 'hu'],
  da: ['da-DK', 'da'],
  fi: ['fi-FI', 'fi'],
  no: ['nb-NO', 'nn-NO', 'no-NO', 'no'],
  ms: ['ms-MY', 'ms'],
  fa: ['fa-IR', 'fa'],
  fil: ['fil-PH', 'tl-PH', 'fil', 'tl'],
  sw: ['sw-KE', 'sw-TZ', 'sw'],
  af: ['af-ZA', 'af'],
  sq: ['sq-AL', 'sq'],
  am: ['am-ET', 'am'],
  hy: ['hy-AM', 'hy'],
  az: ['az-AZ', 'az'],
  eu: ['eu-ES', 'eu'],
  bg: ['bg-BG', 'bg'],
  ca: ['ca-ES', 'ca'],
  hr: ['hr-HR', 'hr'],
  et: ['et-EE', 'et'],
  ka: ['ka-GE', 'ka'],
  sk: ['sk-SK', 'sk'],
  sl: ['sl-SI', 'sl'],
  sr: ['sr-RS', 'sr-SP', 'sr'],
  is: ['is-IS', 'is'],
  lt: ['lt-LT', 'lt'],
  lv: ['lv-LV', 'lv'],
};

// Display names for supported language codes for user-friendly notices
export const LANGUAGE_DISPLAY_NAMES: Record<string, string> = {
  te: 'Telugu',
  hi: 'Hindi',
  ta: 'Tamil',
  kn: 'Kannada',
  ml: 'Malayalam',
  bn: 'Bengali',
  mr: 'Marathi',
  gu: 'Gujarati',
  pa: 'Punjabi',
  ur: 'Urdu',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ja: 'Japanese',
  zh: 'Chinese',
  'zh-TW': 'Traditional Chinese',
  ar: 'Arabic',
  ru: 'Russian',
  pt: 'Portuguese',
  it: 'Italian',
  ko: 'Korean',
  nl: 'Dutch',
  pl: 'Polish',
  tr: 'Turkish',
  uk: 'Ukrainian',
  vi: 'Vietnamese',
  th: 'Thai',
  sv: 'Swedish',
  el: 'Greek',
  he: 'Hebrew',
  id: 'Indonesian',
  cs: 'Czech',
  ro: 'Romanian',
  hu: 'Hungarian',
  da: 'Danish',
  fi: 'Finnish',
  no: 'Norwegian',
  ms: 'Malay',
  fa: 'Persian',
  fil: 'Filipino',
  sw: 'Swahili',
  af: 'Afrikaans',
  sq: 'Albanian',
  am: 'Amharic',
  hy: 'Armenian',
  az: 'Azerbaijani',
  eu: 'Basque',
  bg: 'Bulgarian',
  ca: 'Catalan',
  hr: 'Croatian',
  et: 'Estonian',
  ka: 'Georgian',
  sk: 'Slovak',
  sl: 'Slovenian',
  sr: 'Serbian',
  is: 'Icelandic',
  lt: 'Lithuanian',
  lv: 'Latvian',
};

/**
 * Get human-readable language name from a language code or BCP-47 tag
 */
export const getLanguageDisplayName = (code: string): string => {
  const cleanCode = code ? code.toLowerCase().trim() : '';
  if (LANGUAGE_DISPLAY_NAMES[cleanCode]) {
    return LANGUAGE_DISPLAY_NAMES[cleanCode];
  }
  const base = cleanCode.split('-')[0];
  if (LANGUAGE_DISPLAY_NAMES[base]) {
    return LANGUAGE_DISPLAY_NAMES[base];
  }
  return code ? code.toUpperCase() : 'selected language';
};

/**
 * Asynchronously fetch browser voices, handling `onvoiceschanged` event
 * and avoiding race conditions where getVoices() returns empty array on startup.
 */
export const getAvailableVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve([]);
      return;
    }

    const immediate = window.speechSynthesis.getVoices();
    if (immediate && immediate.length > 0) {
      resolve(immediate);
      return;
    }

    let settled = false;
    const cleanupAndResolve = () => {
      if (!settled) {
        settled = true;
        window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
        resolve(window.speechSynthesis.getVoices() || []);
      }
    };

    const onVoicesChanged = () => {
      cleanupAndResolve();
    };

    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);

    // Timeout fallback after 600ms in case voiceschanged is not supported or already triggered
    setTimeout(() => {
      cleanupAndResolve();
    }, 600);
  });
};

/**
 * Find a matching SpeechSynthesisVoice for a target language code.
 * Follows strict matching rules:
 * 1. Exact match against mapped BCP-47 candidates (e.g., 'te-IN' === 'te-in')
 * 2. Prefix/dialect match (e.g., 'te-IN' matching 'te')
 * 3. Base language family match (2-letter ISO prefix)
 * 4. NEVER falls back to an unrelated language voice (e.g., English for Telugu).
 */
export const findVoiceForLanguage = (
  targetLangCode: string,
  voices: SpeechSynthesisVoice[]
): { voice: SpeechSynthesisVoice | null; resolvedLang: string } => {
  const cleanCode = (targetLangCode === 'auto' ? 'en' : targetLangCode || 'en').toLowerCase().trim();
  const candidates = BCP47_LANGUAGE_MAP[cleanCode] || [cleanCode];
  const primaryBcp47 = candidates[0] || cleanCode;

  if (!voices || voices.length === 0) {
    return { voice: null, resolvedLang: primaryBcp47 };
  }

  // 1. Exact match against candidate list
  for (const candidate of candidates) {
    const normCand = candidate.toLowerCase().replace('_', '-');
    const exactMatch = voices.find((v) => {
      const vLang = v.lang.toLowerCase().replace('_', '-');
      return vLang === normCand;
    });
    if (exactMatch) {
      return { voice: exactMatch, resolvedLang: exactMatch.lang };
    }
  }

  // 2. Prefix match on dialect / region (e.g. voice is 'te-IN' and candidate is 'te')
  for (const candidate of candidates) {
    const normCand = candidate.toLowerCase().replace('_', '-');
    const prefixMatch = voices.find((v) => {
      const vLang = v.lang.toLowerCase().replace('_', '-');
      return vLang.startsWith(normCand + '-') || normCand.startsWith(vLang + '-');
    });
    if (prefixMatch) {
      return { voice: prefixMatch, resolvedLang: prefixMatch.lang };
    }
  }

  // 3. Base language family match (e.g. 'te' in 'te-IN')
  const baseCode = cleanCode.split('-')[0];
  const familyMatch = voices.find((v) => {
    const vBase = v.lang.toLowerCase().replace('_', '-').split('-')[0];
    return vBase === baseCode;
  });
  if (familyMatch) {
    return { voice: familyMatch, resolvedLang: familyMatch.lang };
  }

  // 4. Voice name check if name contains language (e.g. "Telugu")
  const langName = (LANGUAGE_DISPLAY_NAMES[cleanCode] || LANGUAGE_DISPLAY_NAMES[baseCode] || '').toLowerCase();
  if (langName) {
    const nameMatch = voices.find((v) => {
      const vName = v.name.toLowerCase();
      return vName.includes(langName);
    });
    if (nameMatch) {
      return { voice: nameMatch, resolvedLang: nameMatch.lang };
    }
  }

  // STRICT RULE: No match found. Return null. DO NOT fall back to English or an unrelated voice.
  return { voice: null, resolvedLang: primaryBcp47 };
};

/**
 * Centralized Speak Function
 * - Stops any currently playing speech to avoid queue buildup.
 * - Extracts clean text only.
 * - Resolves voice strictly for the requested language.
 * - Returns a user-friendly error if voice is unavailable on this device/browser.
 */
export const speakText = async (
  text: string,
  langCode: string,
  options: { rate?: number; pitch?: number } = {}
): Promise<SpeechResult> => {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return {
      success: false,
      reason: 'unsupported',
      message: 'Speech synthesis is not supported in this browser.',
    };
  }

  // Stop any ongoing or queued speech immediately
  window.speechSynthesis.cancel();

  // Validate clean text
  const cleanText = (text || '').trim();
  if (!cleanText) {
    return {
      success: false,
      reason: 'empty_text',
      message: 'No text provided for speech playback.',
    };
  }

  const voices = await getAvailableVoices();
  const { voice, resolvedLang } = findVoiceForLanguage(langCode, voices);
  const langDisplayName = getLanguageDisplayName(langCode);

  // If no matching voice exists, DO NOT fake audio or use English voice
  if (!voice) {
    return {
      success: false,
      reason: 'voice_unavailable',
      message: `Voice output for ${langDisplayName} is not available on this device/browser.`,
      lang: resolvedLang,
    };
  }

  return new Promise((resolve) => {
    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.voice = voice;
      utterance.lang = voice.lang || resolvedLang;
      utterance.rate = options.rate ?? 1.0;
      utterance.pitch = options.pitch ?? 1.0;

      utterance.onstart = () => {
        resolve({
          success: true,
          voiceName: voice.name,
          lang: utterance.lang,
          message: `Playing audio in ${langDisplayName}...`,
        });
      };

      utterance.onerror = (e) => {
        // If canceled explicitly, not an error
        if (e.error === 'canceled' || e.error === 'interrupted') {
          resolve({
            success: true,
            message: 'Speech stopped.',
          });
          return;
        }
        resolve({
          success: false,
          reason: 'speech_error',
          message: `Unable to play audio for ${langDisplayName}.`,
        });
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      resolve({
        success: false,
        reason: 'speech_error',
        message: `Unable to play audio for ${langDisplayName}.`,
      });
    }
  });
};

/**
 * Cancel and stop any active speech synthesis
 */
export const stopSpeech = (): void => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
};

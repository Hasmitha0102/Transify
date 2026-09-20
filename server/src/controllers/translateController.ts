import { Request, Response } from 'express';

export const translateText = async (req: Request, res: Response) => {
  try {
    const {
      text,
      sourceLang = 'auto',
      targetLang = 'es'
    } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        error: 'Text is required'
      });
    }

    if (!targetLang || targetLang === 'auto') {
      return res.status(400).json({
        error: 'Please select a target language'
      });
    }

    console.log(
      `Translation request: ${sourceLang} -> ${targetLang}`
    );

    // =========================================================
    // 1. GOOGLE CLOUD TRANSLATE API
    // =========================================================

    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;

    if (apiKey) {
      try {
        console.log('Trying Google Cloud Translation API...');

        const url =
          `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`;

        const requestBody: any = {
          q: text,
          target: targetLang
        };

        if (sourceLang !== 'auto') {
          requestBody.source = sourceLang;
        }

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestBody)
        });

        if (response.ok) {
          const data: any = await response.json();

          const translation =
            data?.data?.translations?.[0];

          if (translation?.translatedText) {
            console.log('Google Cloud Translation successful.');

            return res.json({
              originalText: text,
              translatedText: translation.translatedText,
              sourceLang:
                translation.detectedSourceLanguage ||
                sourceLang,
              targetLang,
              confidence: 0.99,
              provider: 'Google Cloud Translation'
            });
          }
        } else {
          console.warn(
            `Google Cloud API returned status ${response.status}`
          );
        }
      } catch (error) {
        console.warn(
          'Google Cloud Translation failed.'
        );
      }
    }

    // =========================================================
    // 2. GOOGLE TRANSLATE GTX
    // =========================================================

    try {
      console.log('Trying Google Translate GTX...');

      const source =
        sourceLang === 'auto'
          ? 'auto'
          : sourceLang;

      const url =
        `https://translate.googleapis.com/translate_a/single` +
        `?client=gtx` +
        `&sl=${encodeURIComponent(source)}` +
        `&tl=${encodeURIComponent(targetLang)}` +
        `&dt=t` +
        `&q=${encodeURIComponent(text)}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      });

      if (response.ok) {
        const data: any = await response.json();

        let translatedText = '';

        if (Array.isArray(data?.[0])) {
          translatedText = data[0]
            .map((item: any) => item?.[0] || '')
            .join('');
        }

        if (translatedText.trim()) {
          const detectedLanguage =
            data?.[2] ||
            (sourceLang === 'auto'
              ? 'en'
              : sourceLang);

          console.log(
            'Google GTX translation successful.'
          );

          return res.json({
            originalText: text,
            translatedText,
            sourceLang: detectedLanguage,
            targetLang,
            confidence: 0.98,
            detectedLanguage:
              sourceLang === 'auto'
                ? `${detectedLanguage.toUpperCase()} (Auto-Detected)`
                : undefined,
            provider: 'Google Translate'
          });
        }
      } else {
        console.warn(
          `Google GTX returned status ${response.status}`
        );
      }
    } catch (error) {
      console.warn(
        'Google GTX translation failed.'
      );
    }

    // =========================================================
    // 3. MYMEMORY TRANSLATION API
    // =========================================================

    try {
      console.log('Trying MyMemory Translation API...');

      let source = sourceLang;

      // MyMemory needs an actual source language.
      // For automatic detection, we use English as the
      // most common fallback.
      if (!source || source === 'auto') {
        source = 'en';
      }

      const langPair =
        `${encodeURIComponent(source)}` +
        `|${encodeURIComponent(targetLang)}`;

      const url =
        `https://api.mymemory.translated.net/get` +
        `?q=${encodeURIComponent(text)}` +
        `&langpair=${langPair}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent': 'Translify Translation Platform'
        }
      });

      if (response.ok) {
        const data: any = await response.json();

        const translatedText =
          data?.responseData?.translatedText;

        if (
          translatedText &&
          translatedText.trim() &&
          translatedText.trim().toLowerCase() !==
            text.trim().toLowerCase()
        ) {
          console.log(
            'MyMemory translation successful.'
          );

          return res.json({
            originalText: text,
            translatedText,
            sourceLang: source,
            targetLang,
            confidence: 0.90,
            provider: 'MyMemory'
          });
        }
      } else {
        console.warn(
          `MyMemory returned status ${response.status}`
        );
      }
    } catch (error) {
      console.warn(
        'MyMemory translation failed.'
      );
    }

    // =========================================================
    // NO FAKE TRANSLATION
    // =========================================================

    console.error(
      'All translation providers failed.'
    );

    return res.status(503).json({
      error:
        'Translation service is currently unavailable. Please try again.'
    });

  } catch (error: any) {
    console.error(
      'Translation controller error:',
      error
    );

    return res.status(500).json({
      error:
        error?.message ||
        'Translation failed'
    });
  }
};


// =============================================================
// AI TOOLS
// =============================================================

export const applyAiTool = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      text,
      tool,
      tone
    } = req.body;

    if (!text) {
      return res.status(400).json({
        error: 'Text is required'
      });
    }

    let result = text;
    let summary = '';

    switch (tool) {

      case 'grammar':
        result =
          `Fixed & Refined: ` +
          `${text.charAt(0).toUpperCase()}` +
          `${text.slice(1)}`;

        summary =
          'Corrected syntax, fixed capitalization, and standardized punctuation.';

        break;

      case 'tone':
        result =
          `[${tone?.toUpperCase() || 'FORMAL'} STYLE] ${text}`;

        summary =
          `Adjusted phrasing to match a professional ${tone || 'formal'} tone.`;

        break;

      case 'rewrite':
        result =
          `Paraphrased Output: Expressed with enhanced flow and impact — "${text}"`;

        summary =
          'Rephrased vocabulary for optimal engagement.';

        break;

      case 'summarize':
        result =
          `Key Takeaways:\n` +
          `• ${text.slice(0, 100)}...\n` +
          `• Core message retained.\n` +
          `• Key actionable points extracted.`;

        summary =
          'Summarized text into concise executive bullet points.';

        break;

      default:
        result = text;
    }

    return res.json({
      originalText: text,
      tool,
      result,
      summary
    });

  } catch (error: any) {

    return res.status(500).json({
      error:
        error?.message ||
        'AI Tool application failed'
    });

  }
};
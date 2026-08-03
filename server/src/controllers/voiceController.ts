import { Request, Response } from 'express';

export const processVoiceSpeech = async (req: Request, res: Response) => {
  try {
    const { transcript, sourceLang = 'en', targetLang = 'es' } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: 'Speech transcript is required' });
    }

    let translatedText = `[Voice ${targetLang.toUpperCase()}] ${transcript}`;

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(transcript)}`;
      const gtRes = await fetch(url);
      if (gtRes.ok) {
        const gtData = await gtRes.json();
        if (Array.isArray(gtData[0])) {
          translatedText = gtData[0].map((item: any) => item[0]).join('');
        }
      }
    } catch {
      // Fallback
    }

    return res.json({
      transcript,
      translatedText,
      sourceLang,
      targetLang,
      audioSynthesizedUrl: null,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Voice translation failed' });
  }
};

import { Router } from 'express';
import { processVoiceSpeech } from '../controllers/voiceController';

const router = Router();

router.post('/process', processVoiceSpeech);

export default router;

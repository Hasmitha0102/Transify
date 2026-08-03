import { Router } from 'express';
import { translateText, applyAiTool } from '../controllers/translateController';

const router = Router();

router.post('/', translateText);
router.post('/ai-tool', applyAiTool);

export default router;

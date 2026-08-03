import { Router } from 'express';
import { processOcrImage } from '../controllers/ocrController';

const router = Router();

router.post('/process', processOcrImage);

export default router;

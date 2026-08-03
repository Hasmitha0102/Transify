import { Router } from 'express';
import { register, login, getProfile, saveFirstLoginLanguage, updateProfile, deleteAccount } from '../controllers/authController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/first-login-language', saveFirstLoginLanguage);
router.put('/profile', authenticateToken, updateProfile);
router.get('/profile', authenticateToken, getProfile);
router.delete('/account', authenticateToken, deleteAccount);

export default router;

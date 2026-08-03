import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import History from '../models/History';

const JWT_SECRET = process.env.JWT_SECRET || 'translify_super_secret_jwt_key_2026';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, mobileNumber = '', villageCity = '', avatarId = 'm1', preferredLanguage = 'es' } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      mobileNumber,
      villageCity,
      avatarId,
      preferredLanguage,
      isFirstLogin: true,
      role: 'user',
      tier: 'Pro',
      wordsTranslated: 0,
      imagesProcessed: 0,
      voiceMinutes: 0,
      documentsProcessed: 0
    });

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        mobileNumber: user.mobileNumber,
        villageCity: user.villageCity,
        avatarId: user.avatarId,
        preferredLanguage: user.preferredLanguage,
        isFirstLogin: user.isFirstLogin,
        role: user.role,
        tier: user.tier,
        wordsTranslated: 0,
        imagesProcessed: 0,
        voiceMinutes: 0,
        documentsProcessed: 0,
        createdAt: user.createdAt
      }
    });
  } catch (err: any) {
    console.error('Registration Error:', err);
    return res.status(500).json({ error: err.message || 'Registration failed due to database error.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !user.password) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(200).json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        mobileNumber: user.mobileNumber,
        villageCity: user.villageCity,
        avatarId: user.avatarId,
        preferredLanguage: user.preferredLanguage,
        isFirstLogin: user.isFirstLogin,
        role: user.role,
        tier: user.tier,
        wordsTranslated: user.wordsTranslated || 0,
        imagesProcessed: user.imagesProcessed || 0,
        voiceMinutes: user.voiceMinutes || 0,
        documentsProcessed: user.documentsProcessed || 0,
        createdAt: user.createdAt
      }
    });
  } catch (err: any) {
    console.error('Login Error:', err);
    return res.status(500).json({ error: err.message || 'Login failed due to database error.' });
  }
};

export const saveFirstLoginLanguage = async (req: Request, res: Response) => {
  try {
    const { userId, preferredLanguage } = req.body;
    if (!userId || !preferredLanguage) {
      return res.status(400).json({ error: 'userId and preferredLanguage are required.' });
    }

    const user = await User.findByIdAndUpdate(userId, { preferredLanguage, isFirstLogin: false }, { new: true });
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    return res.json({ success: true, preferredLanguage: user.preferredLanguage, isFirstLogin: false });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to save preferred language.' });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const { name, mobileNumber, villageCity, preferredLanguage, avatarId, password } = req.body;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }

    const updates: any = {};
    if (name) updates.name = name;
    if (mobileNumber !== undefined) updates.mobileNumber = mobileNumber;
    if (villageCity !== undefined) updates.villageCity = villageCity;
    if (preferredLanguage) updates.preferredLanguage = preferredLanguage;
    if (avatarId) updates.avatarId = avatarId;
    if (password) updates.password = await bcrypt.hash(password, 10);

    const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found.' });
    }

    return res.json({
      success: true,
      user: {
        id: updatedUser._id.toString(),
        name: updatedUser.name,
        email: updatedUser.email,
        mobileNumber: updatedUser.mobileNumber,
        villageCity: updatedUser.villageCity,
        avatarId: updatedUser.avatarId,
        preferredLanguage: updatedUser.preferredLanguage,
        isFirstLogin: updatedUser.isFirstLogin,
        role: updatedUser.role,
        tier: updatedUser.tier,
        wordsTranslated: updatedUser.wordsTranslated || 0,
        imagesProcessed: updatedUser.imagesProcessed || 0,
        voiceMinutes: updatedUser.voiceMinutes || 0,
        createdAt: updatedUser.createdAt
      }
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to update profile.' });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    return res.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        mobileNumber: user.mobileNumber,
        villageCity: user.villageCity,
        avatarId: user.avatarId,
        preferredLanguage: user.preferredLanguage,
        isFirstLogin: user.isFirstLogin,
        role: user.role,
        tier: user.tier,
        wordsTranslated: user.wordsTranslated || 0,
        imagesProcessed: user.imagesProcessed || 0,
        voiceMinutes: user.voiceMinutes || 0,
        createdAt: user.createdAt
      }
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to get profile.' });
  }
};

export const deleteAccount = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }

    await User.findByIdAndDelete(userId);
    await History.deleteMany({ userId });

    return res.json({ success: true, message: 'Account and associated translation history deleted successfully from MongoDB.' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to delete account.' });
  }
};

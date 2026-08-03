import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  mobileNumber?: string;
  villageCity?: string;
  preferredLanguage?: string;
  avatarId?: string;
  isFirstLogin?: boolean;
  role: 'user' | 'admin';
  tier: 'Free' | 'Pro' | 'Enterprise';
  wordsTranslated: number;
  imagesProcessed: number;
  voiceMinutes: number;
  documentsProcessed: number;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  mobileNumber: { type: String, default: '' },
  villageCity: { type: String, default: '' },
  preferredLanguage: { type: String, default: 'es' },
  avatarId: { type: String, default: 'm1' },
  isFirstLogin: { type: Boolean, default: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  tier: { type: String, enum: ['Free', 'Pro', 'Enterprise'], default: 'Pro' },
  wordsTranslated: { type: Number, default: 0 },
  imagesProcessed: { type: Number, default: 0 },
  voiceMinutes: { type: Number, default: 0 },
  documentsProcessed: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);

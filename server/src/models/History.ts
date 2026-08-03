import mongoose, { Schema, Document } from 'mongoose';

export interface IHistory extends Document {
  userId?: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  category: 'text' | 'image' | 'pdf' | 'document' | 'voice' | 'conversation' | 'camera' | 'website' | 'subtitle';
  isFavorite: boolean;
  notes?: string;
  createdAt: Date;
}

const HistorySchema: Schema = new Schema({
  userId: { type: String },
  sourceText: { type: String, required: true },
  translatedText: { type: String, required: true },
  sourceLang: { type: String, required: true, default: 'auto' },
  targetLang: { type: String, required: true },
  category: {
    type: String,
    enum: ['text', 'image', 'pdf', 'document', 'voice', 'conversation', 'camera', 'website', 'subtitle'],
    default: 'text'
  },
  isFavorite: { type: Boolean, default: false },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IHistory>('History', HistorySchema);

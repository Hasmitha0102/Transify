# Translify - Multilingual Neural Translation Platform

Translify is a clean, lightweight, and professional Web Development major project built with **React 19**, **TypeScript**, **Tailwind CSS**, **Node.js Express MVC**, and **MongoDB**.

---

## 🌟 Key Features

1. **Text Translator**:
   - Google Translate API integration supporting 50+ world languages.
   - Auto-Language Detection, Swap languages, Copy, Clear, Character & Word counter, Download TXT, and Text-To-Speech (TTS).

2. **Image Translator (OCR)**:
   - Upload images in PNG, JPG, JPEG, or WEBP format (up to 25MB).
   - Tesseract.js client-side OCR text extraction and neural translation.

3. **Voice Translator**:
   - Web Speech API speech-to-text recognition with real-time transcription.
   - Google translation & Text-To-Speech audio playback.

4. **User Authentication & MongoDB Sync**:
   - Sign Up (Full Name, Email, Mobile Number, Village/City, Password, Confirm Password, Avatar).
   - Password hashing with `bcryptjs` and JWT token authentication.
   - 10 built-in cartoon SVG avatars (5 Male, 5 Female).

5. **First-Login Application Language Preference**:
   - First-time login language selection modal across 50+ languages.
   - Automatic UI interface localization according to preferred language.

6. **User Profile & History Vault**:
   - Clean slate zero-metric initial statistics for new accounts.
   - MongoDB-backed user translation history with search, favorites, category filtering, and JSON export.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide Icons, Tesseract.js
- **Backend**: Node.js, Express, TypeScript, Mongoose, MongoDB, JWT, bcryptjs

---

## 🚀 Getting Started

### 1. Frontend Client
```bash
npm install
npm run dev
```

### 2. Backend Express Server
```bash
cd server
npm install
npm run dev
```

### 3. Production Build
```bash
# Build Frontend
npm run build

# Build Backend
cd server
npm run build
```

---

## 📄 License
Academic Web Development Major Project - Translify.

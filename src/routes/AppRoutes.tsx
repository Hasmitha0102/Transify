import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LandingPage } from '../pages/LandingPage';
import { TextTranslatorPage } from '../pages/TextTranslatorPage';
import { ImageTranslatorPage } from '../pages/ImageTranslatorPage';
import { PdfTranslatorPage } from '../pages/PdfTranslatorPage';
import { DocumentTranslatorPage } from '../pages/DocumentTranslatorPage';
import { VoiceTranslatorPage } from '../pages/VoiceTranslatorPage';
import { LiveConversationPage } from '../pages/LiveConversationPage';
import { CameraTranslatorPage } from '../pages/CameraTranslatorPage';
import { WebsiteTranslatorPage } from '../pages/WebsiteTranslatorPage';
import { SubtitleTranslatorPage } from '../pages/SubtitleTranslatorPage';
import { LanguageLearningPage } from '../pages/LanguageLearningPage';
import { HistoryPage } from '../pages/HistoryPage';
import { UserDashboardPage } from '../pages/UserDashboardPage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { SettingsPage } from '../pages/SettingsPage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { AuthPage } from '../pages/AuthPage';
import { NotFoundPage } from '../pages/NotFoundPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  return <>{children}</>;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/auth" element={<AuthPage />} />

      {/* Protected Feature Routes */}
      <Route path="/translate" element={<ProtectedRoute><TextTranslatorPage /></ProtectedRoute>} />
      <Route path="/image" element={<ProtectedRoute><ImageTranslatorPage /></ProtectedRoute>} />
      <Route path="/pdf" element={<ProtectedRoute><PdfTranslatorPage /></ProtectedRoute>} />
      <Route path="/document" element={<ProtectedRoute><DocumentTranslatorPage /></ProtectedRoute>} />
      <Route path="/voice" element={<ProtectedRoute><VoiceTranslatorPage /></ProtectedRoute>} />
      <Route path="/conversation" element={<ProtectedRoute><LiveConversationPage /></ProtectedRoute>} />
      <Route path="/camera" element={<ProtectedRoute><CameraTranslatorPage /></ProtectedRoute>} />
      <Route path="/website" element={<ProtectedRoute><WebsiteTranslatorPage /></ProtectedRoute>} />
      <Route path="/subtitle" element={<ProtectedRoute><SubtitleTranslatorPage /></ProtectedRoute>} />
      <Route path="/learn" element={<ProtectedRoute><LanguageLearningPage /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><UserDashboardPage /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { TranslationProvider } from './context/TranslationContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { CommandPalette } from './components/common/CommandPalette';
import { FirstLoginLanguageModal } from './components/common/FirstLoginLanguageModal';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <TranslationProvider>
            <Router>
              <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white transition-colors duration-200">
                <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />
                
                <main className="flex-1">
                  <AppRoutes />
                </main>

                <Footer />
                
                <ToastContainer />
                <FirstLoginLanguageModal />
                
                <CommandPalette
                  isOpen={isCommandPaletteOpen}
                  onClose={() => setIsCommandPaletteOpen(false)}
                />
              </div>
            </Router>
          </TranslationProvider>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

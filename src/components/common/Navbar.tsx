import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  User,
  LogOut,
  SlidersHorizontal,
  History,
  Command
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { AvatarImage } from './AvatarPicker';
import { getUIString } from '../../utils/uiTranslations';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenShortcuts?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  const lang = user?.preferredLanguage;

  const navLinks = [
    { name: getUIString(lang, 'navHome'), path: '/' },
    { name: getUIString(lang, 'navTextTranslator'), path: '/translate' },
    { name: getUIString(lang, 'navImageTranslator'), path: '/image' },
    { name: getUIString(lang, 'navVoiceTranslator'), path: '/voice' },
    { name: getUIString(lang, 'navHistory'), path: '/history' },
    { name: getUIString(lang, 'navAbout'), path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#FFFFFF]/95 dark:bg-[#2D221E]/95 border-b border-[#E4D9CE] dark:border-[#594238] transition-colors shadow-[0_4px_20px_rgba(80,55,40,0.04)] dark:shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#8F573F] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-[#2B2521] dark:text-[#F8F2EB]">
              Translify
            </span>
            <span className="text-[10px] text-[#8A6A58] dark:text-[#D6C6BA] font-semibold tracking-widest uppercase -mt-1">
              Neural Translation
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isActive(link.path)
                  ? 'bg-[#F2E5DC] text-[#3A2A24] border border-[#E4D9CE] dark:bg-[#49342B] dark:text-[#F8F2EB] dark:border-[#594238]'
                  : 'text-[#4A403A] dark:text-[#D6C6BA] hover:text-[#2B2521] dark:hover:text-[#F8F2EB] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center space-x-3">
          {onOpenCommandPalette && (
            <button
              onClick={onOpenCommandPalette}
              className="px-2.5 py-1.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] text-xs text-[#3A2A24] dark:text-[#F8F2EB] flex items-center space-x-1.5 hover:border-[#8F573F] transition-all"
            >
              <Command className="w-3.5 h-3.5" />
              <span>K</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] transition-all cursor-pointer"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F8F2EB]" /> : <Moon className="w-4 h-4 text-[#3A2A24]" />}
          </button>

          {/* User Profile / Login */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] transition-all"
              >
                <AvatarImage avatarId={user.avatarId || 'm1'} className="w-7 h-7" />
                <span className="text-xs font-semibold text-[#2B2521] dark:text-[#F8F2EB]">{user.name.split(' ')[0]}</span>
              </button>

              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] rounded-2xl shadow-[0_8px_24px_rgba(80,55,40,0.12)] py-2 z-50 backdrop-blur-xl"
                  >
                    <div className="px-4 py-2 border-b border-[#E4D9CE] dark:border-[#594238] flex items-center space-x-3">
                      <AvatarImage avatarId={user.avatarId || 'm1'} className="w-9 h-9" />
                      <div className="truncate">
                        <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB] truncate">{user.name}</p>
                        <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA] truncate">{user.email}</p>
                      </div>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        className="flex items-center px-4 py-2 text-xs text-[#4A403A] dark:text-[#D6C6BA] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <User className="w-4 h-4 mr-2 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'navProfile')}
                      </Link>
                      <Link
                        to="/history"
                        className="flex items-center px-4 py-2 text-xs text-[#4A403A] dark:text-[#D6C6BA] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <History className="w-4 h-4 mr-2 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'navHistory')}
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-2 text-xs text-[#4A403A] dark:text-[#D6C6BA] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] hover:text-[#2B2521] dark:hover:text-[#F8F2EB]"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <SlidersHorizontal className="w-4 h-4 mr-2 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'navSettings')}
                      </Link>
                    </div>

                    <div className="border-t border-[#E4D9CE] dark:border-[#594238] pt-1">
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left flex items-center px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                      >
                        <LogOut className="w-4 h-4 mr-2" /> {getUIString(lang, 'navLogout')}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold shadow-sm transition-all"
            >
              {getUIString(lang, 'navSignIn')}
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#3A2A24] dark:text-[#F8F2EB]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFFFFF] dark:bg-[#2D221E] border-b border-[#E4D9CE] dark:border-[#594238] px-4 py-4 space-y-2 overflow-hidden shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  isActive(link.path)
                    ? 'bg-[#F2E5DC] text-[#3A2A24] font-bold dark:bg-[#49342B] dark:text-[#F8F2EB]'
                    : 'text-[#4A403A] dark:text-[#D6C6BA] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-[#E4D9CE] dark:border-[#594238] flex items-center justify-between">
              <span className="text-xs text-[#756B63] dark:text-[#D6C6BA]">Theme</span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] text-[#3A2A24] dark:text-[#F8F2EB]"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F8F2EB]" /> : <Moon className="w-4 h-4 text-[#3A2A24]" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

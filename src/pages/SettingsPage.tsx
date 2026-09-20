import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Sun, Moon, Key, User, Phone, MapPin, Globe, Save, Download, Trash2, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { AvatarPicker } from '../components/common/AvatarPicker';
import { getUIString } from '../utils/uiTranslations';
import { downloadFile } from '../utils/formatters';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { user, updateUser, deleteAccount, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const lang = user?.preferredLanguage;

  const [name, setName] = useState(user?.name || '');
  const [mobileNumber, setMobileNumber] = useState(user?.mobileNumber || '');
  const [villageCity, setVillageCity] = useState(user?.villageCity || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || 'es');
  const [avatarId, setAvatarId] = useState(user?.avatarId || 'm1');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      addToast('Name cannot be empty.', 'error');
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      addToast('New password and confirm password do not match.', 'error');
      return;
    }

    if (newPassword && newPassword.length < 6) {
      addToast('Password must be at least 6 characters.', 'error');
      return;
    }

    try {
      await updateUser({
        name,
        mobileNumber,
        villageCity,
        preferredLanguage,
        avatarId,
        ...(newPassword ? { apiKey: newPassword } : {})
      });

      addToast('Profile & application settings saved in MongoDB!', 'success');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      addToast('Failed to save settings to MongoDB.', 'error');
    }
  };

  const handleExportProfile = () => {
    if (!user) return;
    const exportData = {
      profile: user,
      exportDate: new Date().toISOString(),
      platform: 'Translify AI Multilingual Platform'
    };
    downloadFile(JSON.stringify(exportData, null, 2), `${user.name.toLowerCase().replace(/\s+/g, '_')}_profile.json`, 'application/json');
    addToast('Profile exported successfully as JSON!', 'success');
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to permanently delete your account and all MongoDB translation history? This action cannot be undone.')) {
      setIsDeleting(true);
      try {
        await deleteAccount();
        addToast('Account deleted successfully.', 'info');
        navigate('/auth', { replace: true });
      } catch {
        addToast('Failed to delete account.', 'error');
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <SlidersHorizontal className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            {getUIString(lang, 'lblSettingsTitle')}
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Configure your personal details, preferred language, profile avatar, theme, and account export.</p>
        </div>
        <button
          onClick={handleSaveProfile}
          className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{getUIString(lang, 'btnSave')}</span>
        </button>
      </div>

      {/* Avatar Selection Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          <User className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'lblChooseAvatar')}
        </h3>
        <AvatarPicker selectedId={avatarId} onSelect={setAvatarId} />
      </div>

      {/* Personal Info Settings */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          <User className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'lblPersonalDetails')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">{getUIString(lang, 'lblFullName')}</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">{getUIString(lang, 'lblMobile')}</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Mobile Phone Number"
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">{getUIString(lang, 'lblLocation')}</label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3 top-3" />
              <input
                type="text"
                value={villageCity}
                onChange={(e) => setVillageCity(e.target.value)}
                placeholder="Village / City"
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preferred Language Settings */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'lblPreferredLanguage')}
        </h3>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">Selected language will automatically be used as default target for all future translations.</p>
        <div className="max-w-md">
          <LanguageSelector selectedCode={preferredLanguage} onSelect={setPreferredLanguage} label={getUIString(lang, 'lblPreferredLanguage')} />
        </div>
      </div>

      {/* Change Password Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          <Key className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'btnChangePassword')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
            />
          </div>
        </div>
      </div>

      {/* Theme Settings Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          {theme === 'dark' ? <Moon className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" /> : <Sun className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />}
          {getUIString(lang, 'lblAppearance')}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
              theme === 'light'
                ? 'bg-[#F2E5DC] border-[#8F573F] text-[#8F573F] shadow-sm'
                : 'bg-[#FAF8F4] dark:bg-[#211A17] border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA]'
            }`}
          >
            <Sun className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            <span>{getUIString(lang, 'lblLightTheme')}</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#382A24] border-[#C58D70] text-[#F8F2EB] shadow-sm'
                : 'bg-[#FAF8F4] dark:bg-[#211A17] border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA]'
            }`}
          >
            <Moon className="w-4 h-4 text-[#C58D70]" />
            <span>{getUIString(lang, 'lblDarkTheme')}</span>
          </button>
        </div>
      </div>

      {/* Account Export & Danger Zone */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-sm font-bold text-[#2E241F] dark:text-[#F8EEE5] flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          Account Actions & Danger Zone
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            type="button"
            onClick={handleExportProfile}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#3A2A24] dark:text-[#F8F2EB] text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            <span>Export Profile (JSON)</span>
          </button>

          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={isDeleting}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Account</span>
          </button>

          <button
            type="button"
            onClick={() => { logout(); navigate('/auth'); }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#3A2A24] dark:text-[#F8F2EB] text-xs font-semibold flex items-center justify-center space-x-2 transition-all ml-auto cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

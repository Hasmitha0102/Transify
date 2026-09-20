import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Globe, Calendar, LogOut, SlidersHorizontal, Key, Type, Image as ImageIcon, Mic, FileText, CheckCircle2, Clock, Trash2, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/TranslationContext';
import { useToast } from '../context/ToastContext';
import { AvatarImage } from '../components/common/AvatarPicker';
import { getLanguageByCode } from '../utils/languages';
import { getUIString } from '../utils/uiTranslations';

export const UserDashboardPage: React.FC = () => {
  const { user, logout, deleteAccount } = useAuth();
  const { history } = useTranslation();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const lang = user?.preferredLanguage;
  const prefLang = getLanguageByCode(user?.preferredLanguage || 'es');

  const userHistory = history || [];
  const textCount = userHistory.filter(h => h.category === 'text').length;
  const imageCount = userHistory.filter(h => h.category === 'image').length;
  const voiceCount = userHistory.filter(h => h.category === 'voice').length;

  const realWordsTranslated = userHistory.reduce((acc, item) => {
    if (item.sourceText) {
      const words = item.sourceText.trim().split(/\s+/).filter(Boolean).length;
      return acc + words;
    }
    return acc;
  }, 0);

  const targetCounts: Record<string, number> = {};
  userHistory.forEach(h => {
    if (h.targetLang) {
      targetCounts[h.targetLang] = (targetCounts[h.targetLang] || 0) + 1;
    }
  });
  let favLangCode = '';
  let maxCount = 0;
  Object.entries(targetCounts).forEach(([code, count]) => {
    if (count > maxCount) {
      maxCount = count;
      favLangCode = code;
    }
  });

  const favoriteLangDisplay = favLangCode
    ? `${getLanguageByCode(favLangCode).flag} ${getLanguageByCode(favLangCode).name}`
    : getUIString(lang, 'lblNoData');

  const lastRecord = userHistory[0];
  const lastTranslationDisplay = lastRecord
    ? `${lastRecord.sourceText.substring(0, 25)}... → ${lastRecord.translatedText.substring(0, 25)}...`
    : getUIString(lang, 'lblNoTranslationYet');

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

  const stats = [
    { title: getUIString(lang, 'lblTextTranslations'), value: textCount.toString(), icon: Type, color: 'text-[#8F573F] dark:text-[#C58D70]', bg: 'bg-[#FFFFFF] dark:bg-[#2D221E] border-[#E4D9CE] dark:border-[#594238]' },
    { title: getUIString(lang, 'lblImageTranslations'), value: imageCount.toString(), icon: ImageIcon, color: 'text-[#C58D70] dark:text-[#D6C6BA]', bg: 'bg-[#FFFFFF] dark:bg-[#2D221E] border-[#E4D9CE] dark:border-[#594238]' },
    { title: getUIString(lang, 'lblVoiceTranslations'), value: voiceCount.toString(), icon: Mic, color: 'text-[#8F573F] dark:text-[#C58D70]', bg: 'bg-[#FFFFFF] dark:bg-[#2D221E] border-[#E4D9CE] dark:border-[#594238]' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_4px_16px_rgba(80,55,40,0.06)]">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <AvatarImage avatarId={user?.avatarId || 'm1'} className="w-20 h-20 border-2 border-[#8F573F]/30 shadow-sm" />
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h1 className="text-2xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">{user?.name || 'User Profile'}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F2E5DC] text-[#3A2A24] dark:bg-[#382A24] dark:text-[#F8F2EB] border border-[#E4D9CE] dark:border-[#594238] text-[10px] uppercase font-bold tracking-wider">
                {user?.tier || 'Pro'} Member
              </span>
            </div>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">{user?.email}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => navigate('/settings')}
            className="px-4 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{getUIString(lang, 'btnEditProfile')}</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] text-[#3A2A24] dark:text-[#F8F2EB] text-xs font-semibold hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <Key className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            <span>{getUIString(lang, 'btnChangePassword')}</span>
          </button>
          <button
            onClick={handleDeleteAccount}
            disabled={isDeleting}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-500/20 flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Account</span>
          </button>
          <button
            onClick={() => { logout(); navigate('/auth'); }}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] text-[#3A2A24] dark:text-[#F8F2EB] text-xs font-semibold hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{getUIString(lang, 'navLogout')}</span>
          </button>
        </div>
      </div>

      {/* User Information Details Card */}
      <div className="p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-6 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <h3 className="text-base font-bold text-[#2B2521] dark:text-[#F8F2EB] border-b border-[#E4D9CE] dark:border-[#594238] pb-3 flex items-center gap-2">
          <User className="w-5 h-5 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'lblPersonalDetails')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblFullName')}
            </span>
            <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB]">{user?.name || '—'}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblEmail')}
            </span>
            <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB]">{user?.email || '—'}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblMobile')}
            </span>
            <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB]">{user?.mobileNumber || 'Not provided'}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblLocation')}
            </span>
            <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB]">{user?.villageCity || 'Not provided'}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblPreferredLanguage')}
            </span>
            <p className="text-sm font-semibold text-[#8F573F] dark:text-[#C58D70] flex items-center gap-2">
              <span>{prefLang.flag}</span>
              <span>{prefLang.name}</span>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" /> {getUIString(lang, 'lblMemberSince')}
            </span>
            <p className="text-sm font-semibold text-[#2B2521] dark:text-[#F8F2EB]">
              {user?.joinedDate ? new Date(user.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'August 2026'}
            </p>
          </div>
        </div>
      </div>

      {/* Translation Usage Metrics */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#8F573F] dark:text-[#C58D70]" />
          {getUIString(lang, 'lblStatsTitle')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider">{s.title}</span>
                  <Icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <p className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">{s.value}</p>
                <div className="flex items-center text-[10px] text-[#8F573F] dark:text-[#C58D70] space-x-1 font-medium">
                  <CheckCircle2 className="w-3 h-3 text-[#C58D70]" />
                  <span>Real MongoDB metrics</span>
                </div>
              </div>
            );
          })}

          <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider">Words Translated</span>
              <FileText className="w-5 h-5 text-[#C58D70]" />
            </div>
            <p className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">{realWordsTranslated}</p>
            <div className="flex items-center text-[10px] text-[#8F573F] dark:text-[#C58D70] space-x-1 font-medium">
              <CheckCircle2 className="w-3 h-3 text-[#C58D70]" />
              <span>Sum of translated words</span>
            </div>
          </div>
        </div>

        {/* Favorite Language & Last Translation Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
            <span className="text-xs font-bold text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider block">
              {getUIString(lang, 'lblFavoriteLanguage')}
            </span>
            <p className="text-base font-bold text-[#8F573F] dark:text-[#C58D70]">{favoriteLangDisplay}</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
            <span className="text-xs font-bold text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" />
              {getUIString(lang, 'lblLastTranslation')}
            </span>
            <p className="text-xs font-medium text-[#2B2521] dark:text-[#F8F2EB] truncate">{lastTranslationDisplay}</p>
          </div>
        </div>

        {/* Recent Activity List */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
          <h4 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            Recent Activity List
          </h4>
          {userHistory.length === 0 ? (
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] py-4 text-center">No recent translation activity found in MongoDB.</p>
          ) : (
            <div className="space-y-2.5">
              {userHistory.slice(0, 5).map((item) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3 truncate">
                    <span className="font-mono text-[#8F573F] dark:text-[#C58D70] font-bold uppercase shrink-0">{item.sourceLang} → {item.targetLang}</span>
                    <span className="text-[#2B2521] dark:text-[#F8F2EB] truncate">{item.sourceText}</span>
                  </div>
                  <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] shrink-0 ml-2">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

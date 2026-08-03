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

  // Real statistics derived exclusively from actual MongoDB user history
  const userHistory = history || [];
  const textCount = userHistory.filter(h => h.category === 'text').length;
  const imageCount = userHistory.filter(h => h.category === 'image').length;
  const voiceCount = userHistory.filter(h => h.category === 'voice').length;

  // Calculate real Words Translated from user history
  const realWordsTranslated = userHistory.reduce((acc, item) => {
    if (item.sourceText) {
      const words = item.sourceText.trim().split(/\s+/).filter(Boolean).length;
      return acc + words;
    }
    return acc;
  }, 0);

  // Determine Favorite Language from real usage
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
    { title: getUIString(lang, 'lblTextTranslations'), value: textCount.toString(), icon: Type, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
    { title: getUIString(lang, 'lblImageTranslations'), value: imageCount.toString(), icon: ImageIcon, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' },
    { title: getUIString(lang, 'lblVoiceTranslations'), value: voiceCount.toString(), icon: Mic, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <AvatarImage avatarId={user?.avatarId || 'm1'} className="w-20 h-20 border-2 border-indigo-500/40 shadow-xl" />
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h1 className="text-2xl font-extrabold text-white">{user?.name || 'User Profile'}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[10px] uppercase font-bold tracking-wider">
                {user?.tier || 'Pro'} Member
              </span>
            </div>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => navigate('/settings')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-indigo-600/30 transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{getUIString(lang, 'btnEditProfile')}</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-slate-700 flex items-center space-x-1.5"
          >
            <Key className="w-4 h-4 text-amber-400" />
            <span>{getUIString(lang, 'btnChangePassword')}</span>
          </button>
          <button
            onClick={handleDeleteAccount}
            disabled={isDeleting}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold hover:bg-rose-500/20 flex items-center space-x-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Account</span>
          </button>
          <button
            onClick={() => { logout(); navigate('/auth'); }}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800 flex items-center space-x-1.5"
          >
            <LogOut className="w-4 h-4" />
            <span>{getUIString(lang, 'navLogout')}</span>
          </button>
        </div>
      </div>

      {/* User Information Details Card */}
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-400" />
          {getUIString(lang, 'lblPersonalDetails')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblFullName')}
            </span>
            <p className="text-sm font-semibold text-white">{user?.name || '—'}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblEmail')}
            </span>
            <p className="text-sm font-semibold text-white">{user?.email || '—'}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblMobile')}
            </span>
            <p className="text-sm font-semibold text-white">{user?.mobileNumber || 'Not provided'}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblLocation')}
            </span>
            <p className="text-sm font-semibold text-white">{user?.villageCity || 'Not provided'}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblPreferredLanguage')}
            </span>
            <p className="text-sm font-semibold text-indigo-300 flex items-center gap-2">
              <span>{prefLang.flag}</span>
              <span>{prefLang.name}</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" /> {getUIString(lang, 'lblMemberSince')}
            </span>
            <p className="text-sm font-semibold text-white">
              {user?.joinedDate ? new Date(user.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'August 2026'}
            </p>
          </div>
        </div>
      </div>

      {/* Translation Usage Metrics */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          {getUIString(lang, 'lblStatsTitle')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className={`p-6 rounded-3xl bg-slate-900 border ${s.bg} backdrop-blur-md space-y-3`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.title}</span>
                  <Icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <p className="text-3xl font-extrabold text-white">{s.value}</p>
                <div className="flex items-center text-[10px] text-emerald-400 space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Real MongoDB metrics</span>
                </div>
              </div>
            );
          })}

          <div className="p-6 rounded-3xl bg-slate-900 border bg-purple-500/10 border-purple-500/30 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Words Translated</span>
              <FileText className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">{realWordsTranslated}</p>
            <div className="flex items-center text-[10px] text-purple-300 space-x-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Sum of translated words</span>
            </div>
          </div>
        </div>

        {/* Favorite Language & Last Translation Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              {getUIString(lang, 'lblFavoriteLanguage')}
            </span>
            <p className="text-base font-bold text-indigo-300">{favoriteLangDisplay}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              {getUIString(lang, 'lblLastTranslation')}
            </span>
            <p className="text-xs font-medium text-slate-300 truncate">{lastTranslationDisplay}</p>
          </div>
        </div>

        {/* Recent Activity List */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Recent Activity List
          </h4>
          {userHistory.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No recent translation activity found in MongoDB.</p>
          ) : (
            <div className="space-y-2.5">
              {userHistory.slice(0, 5).map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3 truncate">
                    <span className="font-mono text-indigo-400 font-bold uppercase shrink-0">{item.sourceLang} → {item.targetLang}</span>
                    <span className="text-slate-300 truncate">{item.sourceText}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0 ml-2">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

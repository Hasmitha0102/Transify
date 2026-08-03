import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getUIString } from '../../utils/uiTranslations';

export const Footer: React.FC = () => {
  const { user } = useAuth();
  const lang = user?.preferredLanguage;

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-white">Transli<span className="text-indigo-500">fy</span></span>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            {getUIString(lang, 'footerTagline')}
          </p>
        </div>

        {/* Column 2: Products */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Features</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/translate" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navTextTranslator')}</Link></li>
            <li><Link to="/image" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navImageTranslator')}</Link></li>
            <li><Link to="/voice" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navVoiceTranslator')}</Link></li>
            <li><Link to="/history" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navHistory')}</Link></li>
          </ul>
        </div>

        {/* Column 3: Navigation */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/dashboard" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navProfile')}</Link></li>
            <li><Link to="/settings" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navSettings')}</Link></li>
            <li><Link to="/about" className="hover:text-indigo-400 transition-colors">{getUIString(lang, 'navAbout')}</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Translify. {getUIString(lang, 'footerRights')}</p>
        <p className="flex items-center mt-2 sm:mt-0">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 mx-1 fill-rose-500" /> for global intelligence.
        </p>
      </div>
    </footer>
  );
};

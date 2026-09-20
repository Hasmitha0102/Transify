import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-[#F2E5DC] dark:bg-[#49342B] text-[#8F573F] dark:text-[#C58D70] flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238] shadow-sm">
        <Globe className="w-8 h-8" />
      </div>
      <h1 className="text-6xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">404</h1>
      <h2 className="text-xl font-bold text-[#2B2521] dark:text-[#F8F2EB]">Page Not Found</h2>
      <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] max-w-sm">The translation route you requested does not exist or has been relocated.</p>
      <Link
        to="/"
        className="px-6 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold inline-flex items-center space-x-2 shadow-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </Link>
    </div>
  );
};

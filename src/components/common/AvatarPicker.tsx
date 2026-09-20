import React from 'react';

export interface AvatarOption {
  id: string;
  gender: 'male' | 'female';
  name: string;
  bgGradient: string;
  svg: React.ReactNode;
}

export const AVATARS: AvatarOption[] = [
  // 5 Male Avatars
  {
    id: 'm1',
    gender: 'male',
    name: 'Male 1 - Executive',
    bgGradient: 'from-indigo-600 to-purple-600',
    svg: (
      <svg className="w-full h-full viewBox=0 0 100 100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#4F46E5" />
        {/* Skin */}
        <circle cx="50" cy="45" r="22" fill="#FDBA74" />
        {/* Suit Body */}
        <path d="M 20 95 C 20 70 30 65 50 65 C 70 65 80 70 80 95 Z" fill="#1E1B4B" />
        {/* Tie */}
        <path d="M 47 65 L 53 65 L 52 82 L 50 86 L 48 82 Z" fill="#EC4899" />
        {/* Hair */}
        <path d="M 28 42 C 28 25 72 25 72 42 C 65 32 35 32 28 42 Z" fill="#1E293B" />
        {/* Eyes */}
        <circle cx="42" cy="43" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="43" r="2.5" fill="#0F172A" />
        {/* Smile */}
        <path d="M 43 53 Q 50 59 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'm2',
    gender: 'male',
    name: 'Male 2 - Scholar',
    bgGradient: 'from-blue-600 to-cyan-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#0284C7" />
        <circle cx="50" cy="45" r="22" fill="#FED7AA" />
        <path d="M 22 95 C 22 72 32 66 50 66 C 68 66 78 72 78 95 Z" fill="#0F172A" />
        {/* Glasses */}
        <circle cx="41" cy="43" r="7" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
        <circle cx="59" cy="43" r="7" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
        <line x1="48" y1="43" x2="52" y2="43" stroke="#38BDF8" strokeWidth="2.5" />
        {/* Curly Hair */}
        <path d="M 28 40 C 25 22 75 22 72 40 C 65 30 35 30 28 40 Z" fill="#78350F" />
        <path d="M 43 54 Q 50 59 57 54" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'm3',
    gender: 'male',
    name: 'Male 3 - Techie',
    bgGradient: 'from-emerald-600 to-teal-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#059669" />
        <circle cx="50" cy="45" r="22" fill="#FFEDD5" />
        <path d="M 22 95 C 22 72 32 66 50 66 C 68 66 78 72 78 95 Z" fill="#065F46" />
        {/* Hoodie V-neck */}
        <path d="M 42 66 L 50 78 L 58 66 Z" fill="#A7F3D0" />
        {/* Modern Hair */}
        <path d="M 27 45 C 25 24 75 24 73 45 C 65 32 35 32 27 45 Z" fill="#334155" />
        {/* Beard */}
        <path d="M 36 48 C 36 62 64 62 64 48 C 64 56 36 56 36 48 Z" fill="#334155" />
        <circle cx="42" cy="42" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="42" r="2.5" fill="#0F172A" />
        <path d="M 44 51 Q 50 55 56 51" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'm4',
    gender: 'male',
    name: 'Male 4 - Creator',
    bgGradient: 'from-amber-600 to-orange-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#D97706" />
        <circle cx="50" cy="45" r="22" fill="#FDBA74" />
        <path d="M 22 95 C 22 72 32 66 50 66 C 68 66 78 72 78 95 Z" fill="#7C2D12" />
        {/* Beanie Cap */}
        <path d="M 26 40 C 26 20 74 20 74 40 Z" fill="#F59E0B" />
        <rect x="25" y="38" width="50" height="6" rx="3" fill="#D97706" />
        <circle cx="42" cy="46" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="46" r="2.5" fill="#0F172A" />
        <path d="M 43 54 Q 50 60 57 54" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'm5',
    gender: 'male',
    name: 'Male 5 - Lead',
    bgGradient: 'from-violet-600 to-indigo-700',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#7C3AED" />
        <circle cx="50" cy="45" r="22" fill="#FDE68A" />
        <path d="M 22 95 C 22 72 32 66 50 66 C 68 66 78 72 78 95 Z" fill="#3730A3" />
        {/* Sleek Hair */}
        <path d="M 28 42 C 26 22 74 20 72 42 C 60 30 40 30 28 42 Z" fill="#18181B" />
        <circle cx="42" cy="43" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="43" r="2.5" fill="#0F172A" />
        <path d="M 43 53 Q 50 58 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },

  // 5 Female Avatars
  {
    id: 'f1',
    gender: 'female',
    name: 'Female 1 - Leader',
    bgGradient: 'from-pink-600 to-rose-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#DB2777" />
        {/* Long hair background */}
        <path d="M 22 45 C 22 25 78 25 78 45 L 80 75 C 80 85 70 85 70 75 L 70 45 L 30 45 L 30 75 C 30 85 20 85 20 75 Z" fill="#312E81" />
        <circle cx="50" cy="45" r="22" fill="#FDBA74" />
        <path d="M 24 95 C 24 72 34 66 50 66 C 66 66 76 72 76 95 Z" fill="#831843" />
        {/* Front Hair */}
        <path d="M 28 40 C 28 24 72 24 72 40 C 65 30 35 30 28 40 Z" fill="#312E81" />
        <circle cx="42" cy="43" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="43" r="2.5" fill="#0F172A" />
        <path d="M 43 53 Q 50 60 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'f2',
    gender: 'female',
    name: 'Female 2 - Innovator',
    bgGradient: 'from-purple-600 to-indigo-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#9333EA" />
        {/* Ponytail hair */}
        <circle cx="72" cy="38" r="14" fill="#451A03" />
        <circle cx="50" cy="45" r="22" fill="#FED7AA" />
        <path d="M 24 95 C 24 72 34 66 50 66 C 66 66 76 72 76 95 Z" fill="#581C87" />
        {/* Bangs Hair */}
        <path d="M 28 42 C 28 25 72 25 72 42 C 60 30 40 30 28 42 Z" fill="#451A03" />
        <circle cx="41" cy="43" r="6" stroke="#C084FC" strokeWidth="2" fill="none" />
        <circle cx="59" cy="43" r="6" stroke="#C084FC" strokeWidth="2" fill="none" />
        <line x1="47" y1="43" x2="53" y2="43" stroke="#C084FC" strokeWidth="2" />
        <path d="M 44 54 Q 50 59 56 54" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'f3',
    gender: 'female',
    name: 'Female 3 - Designer',
    bgGradient: 'from-teal-600 to-emerald-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#0D9488" />
        {/* Short Bob Hair */}
        <path d="M 24 40 C 24 22 76 22 76 40 L 78 60 L 22 60 Z" fill="#1E293B" />
        <circle cx="50" cy="45" r="22" fill="#FFEDD5" />
        <path d="M 24 95 C 24 72 34 66 50 66 C 66 66 76 72 76 95 Z" fill="#134E4A" />
        <circle cx="42" cy="43" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="43" r="2.5" fill="#0F172A" />
        <path d="M 43 53 Q 50 59 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'f4',
    gender: 'female',
    name: 'Female 4 - Specialist',
    bgGradient: 'from-orange-500 to-amber-600',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#EA580C" />
        {/* Curly Hair back */}
        <circle cx="28" cy="42" r="14" fill="#92400E" />
        <circle cx="72" cy="42" r="14" fill="#92400E" />
        <circle cx="50" cy="45" r="22" fill="#FDBA74" />
        <path d="M 24 95 C 24 72 34 66 50 66 C 66 66 76 72 76 95 Z" fill="#9A3412" />
        <path d="M 28 38 C 28 22 72 22 72 38 Z" fill="#92400E" />
        <circle cx="42" cy="44" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="44" r="2.5" fill="#0F172A" />
        <path d="M 43 53 Q 50 59 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'f5',
    gender: 'female',
    name: 'Female 5 - Strategist',
    bgGradient: 'from-cyan-600 to-blue-700',
    svg: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#0891B2" />
        {/* Top Bun Hair */}
        <circle cx="50" cy="18" r="10" fill="#0F172A" />
        <circle cx="50" cy="45" r="22" fill="#FDE68A" />
        <path d="M 24 95 C 24 72 34 66 50 66 C 66 66 76 72 76 95 Z" fill="#164E63" />
        {/* Sleek Hair Front */}
        <path d="M 28 40 C 28 24 72 24 72 40 C 60 30 40 30 28 40 Z" fill="#0F172A" />
        <circle cx="42" cy="43" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="43" r="2.5" fill="#0F172A" />
        <path d="M 43 53 Q 50 59 57 53" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  }
];

export const getAvatarById = (id?: string): AvatarOption => {
  return AVATARS.find(a => a.id === id) || AVATARS[0];
};

export const AvatarImage: React.FC<{ avatarId?: string; className?: string }> = ({ avatarId, className = 'w-10 h-10' }) => {
  const avatar = getAvatarById(avatarId);
  return (
    <div className={`rounded-full overflow-hidden shrink-0 shadow-md ${className}`}>
      {avatar.svg}
    </div>
  );
};

interface AvatarPickerProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-[#756B63] dark:text-[#D6C6BA]">
          Choose Your Profile Avatar
        </label>
        <span className="text-[10px] text-[#8F573F] dark:text-[#C58D70] font-mono font-semibold">5 Male • 5 Female Avatars</span>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {AVATARS.map((avatar) => {
          const isSelected = selectedId === avatar.id;
          return (
            <button
              key={avatar.id}
              type="button"
              onClick={() => onSelect(avatar.id)}
              className={`p-1.5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center group relative cursor-pointer ${
                isSelected
                  ? 'border-[#8F573F] bg-[#F2E5DC] dark:bg-[#382A24] dark:border-[#C58D70] scale-105 shadow-sm'
                  : 'border-[#E4D9CE] bg-[#FFFFFF] dark:border-[#594238] dark:bg-[#2D221E] hover:border-[#8F573F] hover:scale-102'
              }`}
              title={avatar.name}
            >
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm">
                {avatar.svg}
              </div>
              <span className="text-[9px] text-[#756B63] dark:text-[#D6C6BA] mt-1 font-medium truncate max-w-full">
                {avatar.gender === 'male' ? 'Male' : 'Female'}
              </span>
              {isSelected && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8F573F] text-white text-[9px] flex items-center justify-center font-bold shadow">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

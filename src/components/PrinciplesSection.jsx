import React from 'react';
import { Users, ShieldCheck, Star } from 'lucide-react';
import { translations } from '../data/translations';

// Custom SVG Icon representing a Woman with Long Flowing Hair
const WomanIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="6.5" r="3" />
    <path d="M7.2 6.5C5.8 8.8 5.5 12.5 6.5 16C7.2 18.5 6.8 20.5 6 22" />
    <path d="M16.8 6.5C18.2 8.8 18.5 12.5 17.5 16C16.8 18.5 17.2 20.5 18 22" />
    <path d="M9.5 13a3.5 3.5 0 0 1 5 0" />
    <path d="M7 21v-1a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v1" />
  </svg>
);

export default function PrinciplesSection({ lang = 'ar' }) {
  const t = translations[lang] || translations.ar;

  return (
    <section className="w-full my-12 p-6 sm:p-10 bg-[#efe4cf] rounded-3xl border-2 border-[#926027]/40 shadow-md">
      
      {/* Header Box in Logo Bronze (#926027 Box Above Title) */}
      <div className="text-center space-y-3 mb-10 flex flex-col items-center">
        <div className="bg-[#926027] text-white font-black text-xs sm:text-sm px-5 py-2 rounded-lg border border-[#f5ba18] shadow-md inline-flex items-center gap-2 mx-auto">
          <Star className="w-4 h-4 fill-white" />
          <span>{t.principlesBadge}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-darkNav">
          {t.principlesTitle}
        </h2>

        <p className="text-xs sm:text-sm text-siteGold-900 font-bold max-w-lg mx-auto">
          {t.principlesSubtitle}
        </p>
      </div>

      {/* 3 Cards Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1: أخوة الشعوب */}
        <div className="smooth-card p-6 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group bg-white border border-[#926027]/30 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#f8f2e6] border-2 border-[#926027] flex items-center justify-center text-[#926027] shadow-inner group-hover:bg-[#926027] group-hover:text-white transition-colors">
            <Users className="w-7 h-7" />
          </div>
          <h3 className="font-black text-lg text-darkNav">{t.p1Title}</h3>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {t.p1Desc}
          </p>
        </div>

        {/* Card 2: ريادة المرأة الشابة */}
        <div className="smooth-card p-6 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group bg-white border border-[#926027]/30 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#f8f2e6] border-2 border-[#926027] flex items-center justify-center text-[#926027] shadow-inner group-hover:bg-[#926027] group-hover:text-white transition-colors">
            <WomanIcon className="w-7 h-7" />
          </div>
          <h3 className="font-black text-lg text-darkNav">{t.p2Title}</h3>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {t.p2Desc}
          </p>
        </div>

        {/* Card 3: مواجهة الحرب الخاصة */}
        <div className="smooth-card p-6 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group bg-white border border-[#926027]/30 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#f8f2e6] border-2 border-[#926027] flex items-center justify-center text-[#926027] shadow-inner group-hover:bg-[#926027] group-hover:text-white transition-colors">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="font-black text-lg text-darkNav">{t.p3Title}</h3>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {t.p3Desc}
          </p>
        </div>

      </div>
    </section>
  );
}

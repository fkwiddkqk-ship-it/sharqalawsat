import React from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { translations } from '../data/translations';

export default function Hero({ lang = 'ar', onOpenAbout, onScrollToPosts }) {
  const t = translations[lang] || translations.ar;

  return (
    <section className="relative bg-[#23170d] text-white min-h-[75vh] md:min-h-[80vh] flex flex-col items-center justify-center py-16 px-4 border-b-4 border-[#926027] shadow-2xl text-center overflow-hidden w-full max-w-full select-none">
      
      {/* Semi-Transparent Logo Watermark BEHIND Title - FULL CIRCLE VISIBLE */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden z-0">
        <img 
          src="/logo.png" 
          alt="Watermark Logo" 
          className="w-[260px] sm:w-[340px] md:w-[400px] max-h-[360px] object-contain select-none shadow-sm"
        />
      </div>

      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-8 flex flex-col items-center justify-center px-2">
        
        {/* Main Title Container - Single Line on Desktop, Responsive on Mobile */}
        <div className="relative py-3.5 px-6 sm:px-8 rounded-2xl bg-darkNav/60 backdrop-blur-md border border-[#926027]/60 shadow-xl inline-block max-w-full">
          <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-siteGold-400 tracking-tight whitespace-normal sm:whitespace-nowrap text-center drop-shadow-md">
            {t.heroTitle}
          </h1>
        </div>

        {/* Clear Description Statement */}
        <p className="text-base sm:text-lg md:text-xl text-siteGold-100/95 font-medium leading-relaxed max-w-2xl mx-auto text-center drop-shadow px-2">
          {t.heroDesc}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 w-full">
          <button
            onClick={onOpenAbout}
            className="bg-[#926027] hover:bg-[#a66f2f] text-white font-black px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2.5 text-base border-2 border-[#f5ba18] min-w-[160px]"
          >
            <BookOpen className="w-5 h-5 text-siteGold-300" />
            {t.btnAbout}
          </button>

          <button
            onClick={onScrollToPosts}
            className="text-siteGold-200 hover:text-white font-bold px-5 py-4 text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {t.btnBrowse} <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}

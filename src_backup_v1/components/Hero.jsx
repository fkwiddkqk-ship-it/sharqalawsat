import React, { useState } from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { translations } from '../data/translations';

export default function Hero({ lang = 'ar', onOpenAbout, onScrollToPosts }) {
  const t = translations[lang] || translations.ar;

  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rx = (x - rect.width / 2) / (rect.width / 2);
    const ry = (y - rect.height / 2) / (rect.height / 2);

    setMousePos({ x, y, rx, ry });
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0, rx: 0, ry: 0 });
      }}
      className="relative bg-gradient-to-b from-[#361e10] via-[#2c170b] to-[#1f1007] text-white min-h-[70vh] sm:min-h-[76vh] md:min-h-[80vh] flex flex-col items-center justify-center py-14 sm:py-18 px-4 border-b-4 border-[#926027] shadow-2xl text-center overflow-hidden w-full max-w-full cursor-default select-none"
    >
      
      {/* 1. Ultra-Subtle Mouse Spotlight Glow */}
      {isHovered && (
        <div 
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(245, 186, 24, 0.12), rgba(146, 96, 39, 0.05) 50%, transparent 80%)`,
          }}
        />
      )}

      {/* 2. Sophisticated Parallax Watermark Logo */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden opacity-25 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.rx * -14}px, ${mousePos.ry * -14}px) scale(1.02)`,
        }}
      >
        <img 
          src="/logo.png" 
          alt="Watermark Logo" 
          className="w-[240px] sm:w-[340px] md:w-[420px] max-h-[360px] object-contain select-none filter drop-shadow-[0_0_25px_rgba(146,96,39,0.3)]"
        />
      </div>

      {/* 3. Main Content Container */}
      <div 
        className="max-w-4xl w-full mx-auto relative z-10 space-y-6 sm:space-y-8 flex flex-col items-center justify-center px-2 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.rx * 8}px, ${mousePos.ry * 8}px)`
        }}
      >
        
        {/* Main Title Container */}
        <div 
          className="relative py-3.5 sm:py-4.5 px-6 sm:px-10 rounded-2xl bg-[#180b04]/75 backdrop-blur-md border border-[#926027] shadow-2xl inline-block max-w-full transition-all duration-300"
          style={{
            transform: isHovered 
              ? `rotateX(${mousePos.ry * -3}deg) rotateY(${mousePos.rx * 3}deg)` 
              : 'none',
            boxShadow: isHovered 
              ? '0 20px 40px -10px rgba(0, 0, 0, 0.6), 0 0 25px rgba(245, 186, 24, 0.18)' 
              : '0 10px 25px rgba(0, 0, 0, 0.5)'
          }}
        >
          <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-siteGold-400 tracking-tight whitespace-normal sm:whitespace-nowrap text-center leading-snug sm:leading-tight drop-shadow-md">
            {t.heroTitle}
          </h1>
        </div>

        {/* Clear Description Statement */}
        <p className="text-sm sm:text-lg md:text-xl text-stone-200 font-semibold leading-relaxed max-w-2xl mx-auto text-center drop-shadow-sm px-2">
          {t.heroDesc}
        </p>

        {/* CoMinVi Signature Interactive Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 w-full">
          
          <button
            onClick={onOpenAbout}
            className="btn-cominvi btn-cominvi-primary px-8 py-3.5 sm:py-4 text-sm sm:text-base min-w-[170px]"
          >
            <BookOpen className="w-4.5 h-4.5 text-siteGold-300" />
            <span>{t.btnAbout}</span>
          </button>

          <button
            onClick={onScrollToPosts}
            className="btn-cominvi btn-cominvi-secondary px-6 py-3.5 sm:py-4 text-xs sm:text-sm"
          >
            <span>{t.btnBrowse}</span>
            <ArrowLeft className="w-4 h-4 btn-arrow" />
          </button>

        </div>

      </div>
    </section>
  );
}

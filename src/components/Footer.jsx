import React from 'react';
import { Globe, Mail, Facebook, Twitter, Send, Instagram, Youtube } from 'lucide-react';
import { translations } from '../data/translations';

export default function Footer({ lang = 'ar', onOpenAbout, onOpenStatement, setActiveCategory }) {
  const t = translations[lang] || translations.ar;

  return (
    <footer className="bg-[#926027] text-white border-t-4 border-[#f5ba18] pt-12 pb-8 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 pb-8 border-b border-[#f5ba18]/40">
        
        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-center">
          
          {/* RIGHT COLUMN: أقسام وصفحات الموقع */}
          <div className="md:col-span-4 space-y-3 flex flex-col items-center md:items-start text-center md:text-right pt-10 md:pt-24">
            <h4 className="font-black text-sm text-logoGold-200 uppercase tracking-wider border-r-4 border-[#f5ba18] pr-2.5 mb-1">
              {t.footerPagesTitle}
            </h4>
            <ul className="flex flex-col space-y-2 text-xs text-white font-bold w-full">
              <li>
                <button onClick={() => setActiveCategory('all')} className="hover:text-logoGold-200 transition-colors text-right w-full">
                  • {t.navHome}
                </button>
              </li>
              <li>
                <button onClick={onOpenAbout} className="hover:text-logoGold-200 transition-colors font-bold text-logoGold-100 text-right w-full">
                  • {t.navAbout}
                </button>
              </li>
              <li>
                <button onClick={onOpenStatement} className="hover:text-logoGold-200 transition-colors font-bold text-logoGold-100 text-right w-full">
                  • {t.navStatement}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveCategory('الأخبار')} className="hover:text-logoGold-200 transition-colors text-right w-full">
                  • {t.navNews}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveCategory('مقالات')} className="hover:text-logoGold-200 transition-colors text-right w-full">
                  • {t.navArticles}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveCategory('البحوث والدراسات')} className="hover:text-logoGold-200 transition-colors text-right w-full">
                  • {t.navResearch}
                </button>
              </li>
            </ul>
          </div>

          {/* CENTER COLUMN: اللوغو الدائري المصغر والعبارة */}
          <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-3">
            <img 
              src="/logo.png" 
              alt="شعار المبادرة" 
              className="w-13 h-13 rounded-full border-2 border-[#f5ba18] bg-logoSand-50 p-0.5 shadow-lg mx-auto"
            />
            <div>
              <h3 className="font-black text-lg text-white drop-shadow-sm">{t.siteTitle}</h3>
              <p className="text-xs text-logoGold-200 font-mono font-bold mt-0.5">{t.siteSubtitle}</p>
            </div>

            <p className="text-xs text-logoGold-100 leading-relaxed font-medium drop-shadow-sm max-w-xs mx-auto">
              {t.heroDesc}
            </p>
          </div>

          {/* LEFT COLUMN: Social Media & Email */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end text-center md:text-left space-y-4 pt-10 md:pt-28">
            
            {/* Social Platforms Title & Icons */}
            <div className="space-y-2.5 w-full flex flex-col items-center md:items-end text-center md:text-left">
              <span className="text-xs text-logoGold-200 font-black font-mono border-l-4 border-[#f5ba18] pl-2.5 block mb-1">
                {t.footerSocialTitle}
              </span>

              {/* 5 Icons ONLY */}
              <div className="flex items-center justify-center md:justify-end gap-3">
                <a href="#" title="YouTube" className="w-9 h-9 rounded-full bg-[#2b1604] hover:bg-[#f5ba18] hover:text-[#2b1604] border border-[#f5ba18]/60 flex items-center justify-center text-white transition-colors shadow">
                  <Youtube className="w-4.5 h-4.5" />
                </a>
                <a href="#" title="Telegram" className="w-9 h-9 rounded-full bg-[#2b1604] hover:bg-[#f5ba18] hover:text-[#2b1604] border border-[#f5ba18]/60 flex items-center justify-center text-white transition-colors shadow">
                  <Send className="w-4.5 h-4.5" />
                </a>
                <a href="#" title="Facebook" className="w-9 h-9 rounded-full bg-[#2b1604] hover:bg-[#f5ba18] hover:text-[#2b1604] border border-[#f5ba18]/60 flex items-center justify-center text-white transition-colors shadow">
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a href="#" title="Instagram" className="w-9 h-9 rounded-full bg-[#2b1604] hover:bg-[#f5ba18] hover:text-[#2b1604] border border-[#f5ba18]/60 flex items-center justify-center text-white transition-colors shadow">
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a href="#" title="Twitter / X" className="w-9 h-9 rounded-full bg-[#2b1604] hover:bg-[#f5ba18] hover:text-[#2b1604] border border-[#f5ba18]/60 flex items-center justify-center text-white transition-colors shadow">
                  <Twitter className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

            {/* Official Email Capsule */}
            <div className="inline-flex items-center gap-2 bg-[#2b1604] border border-[#f5ba18]/60 text-logoGold-200 px-4 py-2 rounded-xl text-xs font-bold shadow-md mt-2">
              <Mail className="w-4 h-4 text-[#f5ba18]" />
              <span>{t.footerEmail}</span>
              <a href="mailto:info@sharqalawsat.net" className="text-white hover:text-[#f5ba18] underline font-mono">
                info@sharqalawsat.net
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-logoGold-100 gap-4 text-center">
        <p>{t.footerCopyright}</p>
        <p className="font-mono text-logoGold-200 text-[11px] font-bold">
          {t.footerPlatform}
        </p>
      </div>
    </footer>
  );
}

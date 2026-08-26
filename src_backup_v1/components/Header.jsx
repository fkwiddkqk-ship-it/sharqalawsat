import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Globe, Calendar, Clock, Send, Facebook, Twitter, Instagram, Youtube, ChevronDown } from 'lucide-react';
import { translations } from '../data/translations';

export default function Header({ 
  lang,
  setLang,
  activeCategory, 
  setActiveCategory, 
  searchQuery, 
  setSearchQuery,
  onOpenAbout,
  onOpenStatement
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const t = translations[lang] || translations.ar;

  // Live Clock Ticker Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { id: 'all', label: t.navHome },
    { id: 'about_page', label: t.navAbout, onClick: onOpenAbout },
    { id: 'statement_page', label: t.navStatement, onClick: onOpenStatement },
    { id: 'الأخبار', label: t.navNews },
    { id: 'مقالات', label: t.navArticles },
    { id: 'البحوث والدراسات', label: t.navResearch },
    { id: 'المكتبة', label: t.navLibrary },
  ];

  // Clean Language Options (Text ONLY - NO Country Flags)
  const languages = [
    { code: 'ar', label: 'العربية' },
    { code: 'ku', label: 'Kurmancî' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'en', label: 'English' },
  ];

  // Formatted Locale Date & Time
  const localeCode = lang === 'ar' ? 'ar-EG' : lang === 'tr' ? 'tr-TR' : lang === 'ku' ? 'ku-TR' : 'en-US';
  const formattedDate = currentTime.toLocaleDateString(localeCode, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  const formattedTime = currentTime.toLocaleTimeString(localeCode, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      
      {/* Topmost White Bar: Date, Live Clock, Social Icons, and Flag-free Language Switcher */}
      <div className="bg-white text-gray-900 py-2 px-4 text-xs font-bold border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Date & Live Clock Ticker */}
          <div className="flex items-center gap-4 text-gray-800 shrink-0">
            <div className="flex items-center gap-1.5 bg-[#f8f2e6] text-[#926027] px-2.5 py-1 rounded-md border border-[#926027]/30 shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-[#926027]" />
              <span className="font-semibold">{formattedDate}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#f8f2e6] text-[#926027] px-2.5 py-1 rounded-md border border-[#926027]/30 shadow-xs">
              <Clock className="w-3.5 h-3.5 text-[#926027] animate-pulse" />
              <span className="font-mono font-bold dir-ltr">{formattedTime}</span>
            </div>
          </div>

          {/* Social Links & Flag-Free Language Selector */}
          <div className="flex items-center gap-4 shrink-0">
            
            {/* Social Icons */}
            <div className="flex items-center gap-2.5 text-gray-700">
              <a href="#" title="YouTube" className="hover:text-[#926027] transition-colors"><Youtube className="w-3.5 h-3.5" /></a>
              <a href="#" title="Telegram" className="hover:text-[#926027] transition-colors"><Send className="w-3.5 h-3.5" /></a>
              <a href="#" title="Facebook" className="hover:text-[#926027] transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
              <a href="#" title="Instagram" className="hover:text-[#926027] transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
              <a href="#" title="Twitter / X" className="hover:text-[#926027] transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
            </div>

            <span className="text-gray-300">|</span>

            {/* Language Switcher Dropdown (NO FLAGS - TEXT ONLY) */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 bg-[#f8f2e6] hover:bg-[#efe4cf] text-darkNav px-3 py-1 rounded-lg border border-[#926027]/40 transition-colors shadow-xs text-xs font-bold"
              >
                <Globe className="w-3.5 h-3.5 text-[#926027]" />
                <span>{languages.find(l => l.code === lang)?.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#926027]" />
              </button>

              {/* Language Dropdown Menu */}
              {langDropdownOpen && (
                <div className="absolute left-0 right-0 mt-1 w-32 bg-white border-2 border-[#926027] rounded-xl shadow-2xl py-1 z-50 animate-fadeIn">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-right px-3 py-1.5 text-xs font-bold flex items-center justify-between hover:bg-[#f8f2e6] transition-colors ${
                        lang === l.code ? 'bg-[#926027] text-white' : 'text-darkNav'
                      }`}
                    >
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Main Navbar (Solid Color #926027 matching footer) */}
      <div className="bg-[#926027] text-white border-b-2 border-[#f5ba18] px-4 py-2.5 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          
          {/* Logo ONLY */}
          <div 
            className="flex items-center gap-2 cursor-pointer group shrink-0" 
            onClick={() => { setActiveCategory('all'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            title={t.navHome}
          >
            <img 
              src="/logo.png" 
              alt="شعار المبادرة" 
              className="w-11 h-11 object-contain rounded-full border-2 border-[#f5ba18] bg-logoSand-50 p-0.5 shadow-md group-hover:scale-105 transition-transform"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-semibold text-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (cat.onClick) {
                      cat.onClick();
                    } else {
                      setActiveCategory(cat.id);
                    }
                  }}
                  className={`px-3.5 py-2 rounded-lg transition-all text-xs sm:text-sm ${
                    isActive 
                      ? 'bg-[#2b1604] text-[#f5ba18] font-black shadow border border-[#f5ba18]/60' 
                      : 'text-white hover:text-[#f5ba18] hover:bg-[#744719]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Search Input */}
          <div className="hidden sm:flex items-center relative w-48 lg:w-56">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#2b1604] text-white text-xs border border-[#f5ba18]/60 rounded-full py-1.5 pr-8 pl-3 focus:outline-none focus:border-[#f5ba18] transition-all placeholder:text-white/60"
            />
            <Search className="w-3.5 h-3.5 text-[#f5ba18] absolute right-2.5 pointer-events-none" />
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#f5ba18] hover:bg-[#744719] transition-colors"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#f5ba18]/40 space-y-2">
            <div className="relative w-full mb-2 sm:hidden">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#2b1604] text-white text-xs border border-[#f5ba18]/60 rounded-lg py-2 pr-8 pl-3 focus:outline-none focus:border-[#f5ba18]"
              />
              <Search className="w-3.5 h-3.5 text-[#f5ba18] absolute right-2.5 top-2.5" />
            </div>

            <div className="grid grid-cols-2 gap-1 font-semibold text-xs text-center">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      if (cat.onClick) {
                        cat.onClick();
                      } else {
                        setActiveCategory(cat.id);
                      }
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2 rounded-md transition-colors ${
                      isActive 
                        ? 'bg-[#2b1604] text-[#f5ba18] font-black border border-[#f5ba18]' 
                        : 'text-white hover:bg-[#744719]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </header>
  );
}

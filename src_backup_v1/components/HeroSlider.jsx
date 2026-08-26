import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Flag, BookOpen, Sparkles, Star } from 'lucide-react';

export default function HeroSlider({ onOpenAbout, onOpenStatement }) {
  const slides = [
    {
      id: 1,
      title: "مبادرة شبيبة الشرق الأوسط",
      subtitle: "Înîsiyatîfa Ciwanên Rojhilata Navîn",
      quote: "من أجل تمكين دور الشبيبة، تعزيز أخوة الشعوب، وترسيخ قيم الديمقراطية وحرية المرأة في الشرق الأوسط وشمال أفريقيا.",
      badge: "الرسالة الأساسية",
      bgGradient: "from-darkNav via-siteGold-900 to-darkNav",
      ctaText: "عن المبادرة",
      ctaAction: onOpenAbout
    },
    {
      id: 2,
      title: "الشباب وبناء المستقبل الحر",
      subtitle: "مؤتمر وكونفرانس شبيبة المنطقة",
      quote: "ناقش مؤتمر شبيبة الشرق الأوسط سُبل تصدي الشباب للحرب الخاصة والتأثيرات السلبية للحداثة الرأسمالية وبناء مجتمع ديمقراطي بيئي حر.",
      badge: "البيان الختامي",
      bgGradient: "from-siteRed-800 via-darkNav to-siteRed-800",
      ctaText: "قراءة البيان الختامي",
      ctaAction: onOpenStatement
    },
    {
      id: 3,
      title: "أخوة الشعوب والتكامل الشبابي",
      subtitle: "عرب • كرد • سريان • أرمن • ايزيديون • تركمان",
      quote: "تكامل وطاقات شبيبة الشرق الأوسط هي الضمان الحقيقي لتحقيق التغيير الديمقراطي والعدالة الاجتماعية والعيش المشترك.",
      badge: "الوحدة الشابة",
      bgGradient: "from-siteGold-900 via-[#2d1b0d] to-darkNav",
      ctaText: "استعراض الأنشطة والبحوث",
      ctaAction: null
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full overflow-hidden bg-darkNav border-b-4 border-siteGold-500 shadow-xl">
      {/* Active Slide Render */}
      <div className="relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center py-12 px-4 transition-all duration-700 ease-in-out">
        
        {slides.map((slide, index) => {
          if (index !== currentSlide) return null;
          return (
            <div 
              key={slide.id}
              className={`w-full max-w-5xl mx-auto text-center space-y-6 animate-fadeIn transition-opacity duration-500`}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-siteGold-500 text-darkNav px-4 py-1 rounded-full text-xs font-black shadow-md mx-auto">
                <Star className="w-3.5 h-3.5 fill-darkNav" />
                <span>{slide.badge}</span>
              </div>

              {/* Slide Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-wide drop-shadow-md">
                {slide.title}
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-siteGold-300 font-mono font-bold tracking-wider uppercase">
                {slide.subtitle}
              </p>

              {/* Quote Statement */}
              <div className="max-w-3xl mx-auto bg-darkNav/60 backdrop-blur border border-siteGold-500/30 p-5 rounded-2xl shadow-inner">
                <p className="text-base sm:text-lg text-siteGold-100 font-medium leading-relaxed italic">
                  "{slide.quote}"
                </p>
              </div>

              {/* CTA Button */}
              {slide.ctaText && (
                <div className="pt-2">
                  <button
                    onClick={slide.ctaAction}
                    className="bg-siteGold-500 hover:bg-siteGold-400 text-darkNav font-black px-7 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all text-sm border-2 border-siteGold-300 inline-flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4 text-darkNav" />
                    {slide.ctaText}
                  </button>
                </div>
              )}
            </div>
          );
        })}

      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-darkNav/80 hover:bg-siteGold-500 text-siteGold-300 hover:text-darkNav p-2.5 rounded-full border border-siteGold-500/40 transition-colors shadow-md z-20"
        aria-label="السلايد السابق"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <button 
        onClick={nextSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-darkNav/80 hover:bg-siteGold-500 text-siteGold-300 hover:text-darkNav p-2.5 rounded-full border border-siteGold-500/40 transition-colors shadow-md z-20"
        aria-label="السلايد التالي"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Slide Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all ${
              idx === currentSlide ? 'w-8 bg-siteGold-500' : 'w-2.5 bg-siteGold-800 hover:bg-siteGold-600'
            }`}
            aria-label={`سلايد ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Heart, ShieldCheck, Sun, Sparkles, Quote } from 'lucide-react';
import { translations } from '../data/translations';

export default function StatsAndValuesSection({ lang = 'ar' }) {
  const t = translations[lang] || translations.ar;

  const values = [
    {
      title: 'العدالة الاجتماعية والحرية',
      desc: 'ترسيخ قيم العدالة والمساواة الحقيقية بين جميع الفئات والشبيبة وتطوير المجتمع.',
      icon: Heart,
    },
    {
      title: 'ريادة المرأة الشابة',
      desc: 'المشاركة القيادية والطليعية للمرأة الشابة في كافة المجالات والمكتسبات الديمقراطية.',
      icon: Sparkles,
    },
    {
      title: 'الوعي البيئي والديمقراطي',
      desc: 'ترسيخ نمط عيش بيئي ديمقراطي يحافظ على الطبيعة والمجتمع ضد الجشع والرأسمالية.',
      icon: Sun,
    },
    {
      title: 'أخوة الشعوب والتآخي',
      desc: 'العمل النضالي المشترك بين العربي، الكردي، السرياني، الأرمني، والايزيدي بروح واحدة.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="w-full space-y-12 my-12">
      
      {/* Institutional Quote Highlight (Vibrant Amber Gold & Refined Thin White Text) */}
      <div className="relative bg-gradient-to-r from-[#926027] via-[#a87132] to-[#926027] text-white p-8 sm:p-12 rounded-3xl border-3 border-[#f5ba18] shadow-2xl text-center space-y-5 overflow-hidden">
        
        {/* Soft Background Shimmer Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />

        {/* Top Gold Badge Icon */}
        <div className="w-14 h-14 rounded-2xl bg-[#1f1107] border-2 border-[#f5ba18] flex items-center justify-center text-[#f5ba18] mx-auto shadow-xl relative z-10">
          <Quote className="w-7 h-7 text-[#f5ba18]" />
        </div>

        {/* The Quote Statement - Refined Thin/Medium Font Weight & Upright */}
        <blockquote className="text-white text-lg sm:text-xl md:text-2xl font-medium not-italic max-w-3xl mx-auto leading-relaxed drop-shadow-sm relative z-10 px-2">
          "إن الشبيبة هم المحرك الأساسي والأصيل لأي تحول ديمقراطي عادل، والتآخي النضالي المستقل هو ضمانتنا لبناء الأمة الديمقراطية في الشرق الأوسط."
        </blockquote>

        {/* Attribution Sub-badge */}
        <div className="relative z-10 pt-2">
          <span className="inline-block bg-[#1f1107] text-[#f5ba18] font-mono font-bold text-xs px-5 py-1.5 rounded-full border border-[#f5ba18]/60 shadow-lg">
            — من الوثيقة التأسيسية لمبادرة شبيبة الشرق الأوسط
          </span>
        </div>

      </div>

      {/* Core Values Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-2xl font-black text-darkNav">القيم والمبادئ الموجهة</h3>
          <p className="text-xs sm:text-sm text-stone-600 font-bold">المرتكزات الأخلاقية والفكرية لنضال الشبيبة</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="smooth-card p-6 rounded-2xl bg-white border border-[#926027]/30 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#f8f2e6] border border-[#926027]/40 flex items-center justify-center text-[#926027] shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-black text-base text-darkNav">{val.title}</h4>
                <p className="text-xs text-stone-700 font-medium leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}

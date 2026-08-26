import React from 'react';
import { Heart, ShieldCheck, Sun, Sparkles } from 'lucide-react';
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
      
      {/* 1. Institutional Quote Highlight */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border-2 border-[#926027]/40 shadow-md text-center space-y-4 relative overflow-hidden">
        <div className="w-12 h-12 rounded-full bg-[#f8f2e6] border border-[#926027] flex items-center justify-center text-[#926027] mx-auto shadow-inner">
          <Sun className="w-6 h-6" />
        </div>
        <blockquote className="text-lg sm:text-xl font-black text-darkNav max-w-3xl mx-auto leading-relaxed italic">
          "إن الشبيبة هم المحرك الأساسي والأصيل لأي تحول ديمقراطي عادل، والتآخي النضالي المستقل هو ضمانتنا لبناء الأمة الديمقراطية في الشرق الأوسط."
        </blockquote>
        <p className="text-xs font-mono font-bold text-[#926027]">
          — من الوثيقة التأسيسية لمبادرة شبيبة الشرق الأوسط
        </p>
      </div>

      {/* 2. Core Values Grid */}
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

import React, { useEffect } from 'react';
import { BookOpen, Users, Flag, ShieldCheck, Sparkles, Download, CheckCircle, ArrowRight, Sun } from 'lucide-react';

export default function AboutPage({ onBack, onOpenStatement }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10 animate-fadeIn text-darkNav">
      
      {/* Header Banner */}
      <div className="bg-[#23170d] text-white p-8 sm:p-12 rounded-3xl border-4 border-[#926027] shadow-2xl space-y-4 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-[#926027] text-white px-4 py-1 rounded-full text-xs font-black border border-[#f5ba18]">
          <Sun className="w-4 h-4" />
          <span>التعريف والمبادئ</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-siteGold-400">
          ماهية مبادرة شبيبة الشرق الأوسط
        </h1>

        <p className="text-base sm:text-lg text-siteGold-100 font-medium max-w-2xl mx-auto leading-relaxed">
          إطار عمل وتكتل شبابي ديمقراطي مستقل ينشط في منطقة الشرق الأوسط وشمال أفريقيا لتعزيز أخوة الشعوب والحرية وريادة المرأة الشابة.
        </p>
      </div>

      {/* Main Narrative Section */}
      <div className="smooth-card rounded-3xl p-6 sm:p-10 space-y-8 bg-white border-2 border-[#926027]/40 shadow-xl">
        
        <div className="space-y-4 border-b border-[#926027]/20 pb-6">
          <h2 className="text-2xl font-black text-[#926027] flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> النشأة والرؤية الفكرية
          </h2>
          <p className="text-stone-800 leading-relaxed font-medium text-base sm:text-lg">
            انطلقت مبادرة شبيبة الشرق الأوسط بجهود ذاتية ومستقلة لممثلي وأعضاء الحركات والمنظمات الشبابية في المنطقة، إيماناً منها بضرورة تكاتف الشبيبة وتوحيد الرؤى والنضال ضد سياسات الاستبداد والتأثيرات السلبية للحداثة الرأسمالية والحرب الخاصة.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="p-5 rounded-2xl bg-[#f8f2e6] border border-[#926027]/30 space-y-2">
            <div className="flex items-center gap-2 text-[#926027] font-black text-lg">
              <Users className="w-5 h-5" /> أخوة الشعوب
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              تكامل وطاقات الشبيبة العربية، الكردية، السريانية، الأرمنية، الايزيدية، والتركمانية في إطار نضالي ديمقراطي واحد يسعى لتحقيق السلام والتآخي.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#f8f2e6] border border-[#926027]/30 space-y-2">
            <div className="flex items-center gap-2 text-siteRed-600 font-black text-lg">
              <Sparkles className="w-5 h-5" /> ريادة المرأة الشابة
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              تمكين المشاركة الطليعية للمرأة الشابة في قيادة التغيير الديمقراطي والاجتماعي والثقافي وحماية المكتسبات الديمقراطية.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#f8f2e6] border border-[#926027]/30 space-y-2">
            <div className="flex items-center gap-2 text-[#926027] font-black text-lg">
              <ShieldCheck className="w-5 h-5" /> مواجهة الحرب الخاصة
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              بناء الوعي الفكري والفلسفي والذهني لدى الشباب لحمايتهم من سياسات التغريب والتهجير القسري والضغوطات الاقتصادية.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#f8f2e6] border border-[#926027]/30 space-y-2">
            <div className="flex items-center gap-2 text-[#926027] font-black text-lg">
              <Flag className="w-5 h-5" /> الأمة الديمقراطية
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              ترسيخ نموذج مجتمعي بيئي ديمقراطي يكفل حقوق كافة الشعوب والمكونات في إدارة شؤونها بحرية وعدالة.
            </p>
          </div>

        </div>

        {/* PDF Download Section */}
        <div className="pt-6 border-t border-[#926027]/30 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#efe4cf] p-6 rounded-2xl border border-[#926027]/40">
          <div>
            <h3 className="font-black text-base text-darkNav">وثيقة "ماهية المبادرة" الكرتية الرسمية (PDF)</h3>
            <p className="text-xs text-stone-700 font-bold mt-0.5">يمكنك تحميل الوثيقة الرسمية الكاملة المعتمدة من المؤتمر</p>
          </div>

          <a 
            href="https://sharqalawsat.net/ar/wp-content/uploads/2024/05/ماهية-المبادرة4.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#926027] hover:bg-[#744719] text-white font-black px-6 py-3 rounded-xl shadow border border-[#f5ba18] transition-colors flex items-center gap-2 text-xs shrink-0"
          >
            <Download className="w-4 h-4 text-siteGold-300" /> تحميل وثيقة PDF
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-darkNav bg-stone-200 hover:bg-stone-300 px-4 py-2.5 rounded-xl transition-colors"
          >
            <ArrowRight className="w-4 h-4" /> العودة للصفحة الرئيسية
          </button>

          <button
            onClick={onOpenStatement}
            className="bg-siteRed-600 hover:bg-siteRed-700 text-white font-black text-xs px-6 py-2.5 rounded-xl shadow transition-colors flex items-center gap-2 border border-siteGold-300"
          >
            <Flag className="w-4 h-4" /> قراءة البيان الختامي للمؤتمر
          </button>
        </div>

      </div>

    </div>
  );
}

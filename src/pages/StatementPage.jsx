import React, { useEffect } from 'react';
import { Flag, CheckCircle, ArrowRight, Printer, Share2, Copy, Check } from 'lucide-react';

export default function StatementPage({ onBack }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fadeIn text-darkNav">
      
      {/* Top Banner (Updated background to #23170d rich bronze) */}
      <div className="bg-[#23170d] text-white p-8 sm:p-12 rounded-3xl border-4 border-[#926027] shadow-2xl space-y-4 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-[#926027] text-white px-4 py-1 rounded-full text-xs font-black border border-[#f5ba18]">
          <Flag className="w-4 h-4 text-siteGold-300" />
          <span>الوثيقة الرسمية</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-siteGold-400">
          البيان الختامي لمؤتمر شبيبة الشرق الأوسط
        </h1>

        <p className="text-base sm:text-lg text-siteGold-100 font-medium max-w-2xl mx-auto leading-relaxed">
          القرارات والتوصيات النهائية الصادرة عن المؤتمر التأسيسي لشبيبة الشرق الأوسط وشمال أفريقيا.
        </p>
      </div>

      {/* Main Statement Document (High Contrast Text & Clean Sand Box) */}
      <div className="smooth-card rounded-3xl p-6 sm:p-10 space-y-8 bg-white border-2 border-[#926027]/40 shadow-xl">
        
        {/* Action Header */}
        <div className="flex items-center justify-between border-b border-stone-300 pb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#926027] hover:bg-[#744719] px-4 py-2 rounded-xl border border-[#f5ba18] transition-colors shadow-sm"
          >
            <ArrowRight className="w-4 h-4 text-siteGold-300" /> العودة للصفحة الرئيسية
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              title="نسخ رابط البيان"
              className="p-2 text-[#926027] hover:bg-[#f8f2e6] rounded-lg transition-colors border border-[#926027]/40"
            >
              {copied ? <Check className="w-4.5 h-4.5 text-emerald-600" /> : <Copy className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={handlePrint}
              title="طباعة البيان"
              className="p-2 text-[#926027] hover:bg-[#f8f2e6] rounded-lg transition-colors border border-[#926027]/40"
            >
              <Printer className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Official Preamble Statement (Crisp Dark Text) */}
        <div className="space-y-4 text-stone-900 leading-relaxed text-base sm:text-lg font-bold">
          <h2 className="text-2xl font-black text-[#926027] border-b-2 border-[#926027]/30 pb-2">
            إلى كافة شبيبة الشرق الأوسط وشعوب المنطقة المناضلة
          </h2>

          <p className="text-stone-800">
            انعقد مؤتمر شبيبة الشرق الأوسط بمشاركة واسعة لممثلي الحركات والمنظمات الشبابية من مختلف البلدان والمكونات الأصيلة في المنطقة (عرب، كرد، سريان، أرمن، ايزيديون، تركمان). ناقش الحاضرون على مدى أيام الفعاليات التطورات السياسية، الاجتماعية، والفكرية، والتحديات الجسيمة التي تواجه الشبيبة في ظل الحروب والأزمات المتواصلة.
          </p>

          <blockquote className="bg-[#f8f2e6] border-r-4 border-[#926027] p-5 rounded-l-2xl italic font-black text-darkNav shadow-sm my-6 text-base sm:text-lg">
            "إن الشبيبة هم المحرك الأساسي لأي تغيير ديمقراطي حقيقي، ولا يمكن التأسيس لمستقبل حر وعادل في الشرق الأوسط دون التضامن الوثيق والتكامل النضالي بين كافة المكونات الشبابية."
          </blockquote>
        </div>

        {/* Official Resolutions List */}
        <div className="space-y-4 pt-4 border-t border-stone-300">
          <h3 className="text-xl font-black text-[#926027] flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#926027]" /> أهم التوصيات والقرارات الرسمية:
          </h3>

          <ul className="space-y-3 text-xs sm:text-sm text-stone-900 font-bold pr-2">
            <li className="flex items-start gap-3 bg-[#f8f2e6] p-4 rounded-xl border border-[#926027]/30 shadow-sm">
              <span className="bg-[#926027] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-black">1</span>
              <span className="text-stone-900 leading-relaxed">تأطير وتفعيل لجنة تنسيقية شبابية دائمة لمتابعة قرارات ومشاريع مبادرة شبيبة الشرق الأوسط.</span>
            </li>
            <li className="flex items-start gap-3 bg-[#f8f2e6] p-4 rounded-xl border border-[#926027]/30 shadow-sm">
              <span className="bg-[#926027] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-black">2</span>
              <span className="text-stone-900 leading-relaxed">تأسيس أكاديميات فكرية وثقافية لتطوير الوعي الذهني والفلسفي للشبيبة ومواجهة الحرب الخاصة.</span>
            </li>
            <li className="flex items-start gap-3 bg-[#f8f2e6] p-4 rounded-xl border border-[#926027]/30 shadow-sm">
              <span className="bg-[#926027] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-black">3</span>
              <span className="text-stone-900 leading-relaxed">دعم ريادة المرأة الشابة في قيادة التنظيمات الشبابية وضمان تمثيلها الفاعل والمساوي.</span>
            </li>
            <li className="flex items-start gap-3 bg-[#f8f2e6] p-4 rounded-xl border border-[#926027]/30 shadow-sm">
              <span className="bg-[#926027] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-black">4</span>
              <span className="text-stone-900 leading-relaxed">إطلاق منصات إعلامية وبحثية لتوثيق وتعميم نتاجات الشبيبة والدارسين في العلوم الاجتماعية.</span>
            </li>
          </ul>
        </div>

        {/* Footer Action */}
        <div className="pt-6 border-t border-stone-300 flex flex-col sm:flex-row justify-between items-center text-xs font-bold gap-4">
          <span className="text-stone-600 font-bold">الوفود واللجان التنسيقية المشاركة</span>
          <button
            onClick={onBack}
            className="bg-[#926027] text-white px-6 py-2.5 rounded-xl font-black hover:bg-[#744719] transition-colors shadow border border-[#f5ba18]"
          >
            العودة للصفحة الرئيسية
          </button>
        </div>

      </div>

    </div>
  );
}

import React from 'react';
import { AlertTriangle, Home, ArrowRight, BookOpen } from 'lucide-react';

export default function NotFoundPage({ onGoHome }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-8 animate-fadeIn text-darkNav">
      
      <div className="smooth-card rounded-3xl p-10 sm:p-14 bg-white border-4 border-[#926027] shadow-2xl space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#f8f2e6] border-2 border-[#926027] flex items-center justify-center text-siteRed-600 mx-auto shadow-inner">
          <AlertTriangle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-[#926027] bg-[#f8f2e6] px-3 py-1 rounded-full border border-[#926027]/30">
            خطأ 404 - الصفحة غير موجودة
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-darkNav">
            عذراً، هذه الصفحة غير متوفرة!
          </h1>
          <p className="text-sm text-stone-600 font-bold max-w-md mx-auto leading-relaxed pt-1">
            يبدو أن الرابط الذي حاولت الوصول إليه قد تم نقله أو تغييره، أو لم يعد موجوداً في الأرشيف الرسمي للمبادرة.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onGoHome}
            className="bg-[#926027] hover:bg-[#744719] text-white font-black px-7 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm border border-[#f5ba18]"
          >
            <Home className="w-4.5 h-4.5 text-siteGold-300" />
            العودة للصفحة الرئيسية
          </button>
        </div>

      </div>

    </div>
  );
}

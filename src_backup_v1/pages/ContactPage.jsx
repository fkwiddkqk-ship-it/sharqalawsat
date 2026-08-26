import React, { useState } from 'react';
import { Mail, Send, CheckCircle, MapPin, Globe, MessageSquare } from 'lucide-react';

export default function ContactPage({ onBack }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 animate-fadeIn text-darkNav">
      
      {/* Top Banner */}
      <div className="bg-[#23170d] text-white p-8 sm:p-10 rounded-3xl border-4 border-[#926027] shadow-xl text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 bg-[#926027] text-white text-xs px-3.5 py-1 rounded-full border border-[#f5ba18] mx-auto">
          <Mail className="w-3.5 h-3.5" /> التواصل المباشر
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-siteGold-400">
          التواصل مع مبادرة شبيبة الشرق الأوسط
        </h1>
        <p className="text-xs sm:text-sm text-siteGold-100 font-bold max-w-lg mx-auto">
          يسرنا استقبال آرائكم واستفساراتكم ورسائل التضامن من كافة المنظمات والشبيبة في المنطقة.
        </p>
      </div>

      {/* Form Container */}
      <div className="smooth-card rounded-3xl p-6 sm:p-10 bg-white border-2 border-[#926027]/40 shadow-xl space-y-6">
        
        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
            <h3 className="text-2xl font-black text-darkNav">تم إرسال رسالتكم بنجاح!</h3>
            <p className="text-xs sm:text-sm text-stone-600 font-bold max-w-md mx-auto">
              شكراً لتواصلكم مع اللجنة الإعلامية والتنسيقية لمبادرة شبيبة الشرق الأوسط. سيتم الرد عليكم في أقرب وقت.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-[#926027] text-white font-bold text-xs px-6 py-2.5 rounded-xl border border-[#f5ba18]"
            >
              إرسال رسالة أخرى
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-darkNav">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسمك الكريـم"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#f8f2e6] text-darkNav text-xs border border-[#926027]/40 rounded-xl p-3 focus:outline-none focus:border-[#926027]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-darkNav">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  placeholder="yourname@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#f8f2e6] text-darkNav text-xs border border-[#926027]/40 rounded-xl p-3 focus:outline-none focus:border-[#926027]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-darkNav">موضوع الرسالة</label>
              <input
                type="text"
                required
                placeholder="عنوان أو موضوع الاستفسار"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-[#f8f2e6] text-darkNav text-xs border border-[#926027]/40 rounded-xl p-3 focus:outline-none focus:border-[#926027]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-darkNav">نص الرسالة</label>
              <textarea
                required
                rows={5}
                placeholder="اكتب رسالتك أو استفسارك هنا..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#f8f2e6] text-darkNav text-xs border border-[#926027]/40 rounded-xl p-3 focus:outline-none focus:border-[#926027]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#926027] hover:bg-[#744719] text-white font-black py-3.5 rounded-xl shadow-lg transition-all text-sm border border-[#f5ba18] flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-siteGold-300" /> إرسال الرسالة إلى المبادرة
            </button>
          </form>
        )}

      </div>

    </div>
  );
}

import React, { useEffect } from 'react';
import { X, Calendar, Tag, Share2, Copy, Check, Printer, ArrowRight } from 'lucide-react';

export default function PostModal({ post, onClose }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!post) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-darkNav/80 backdrop-blur-sm flex justify-center items-start p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-[#ffffff] w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-auto border-2 border-siteGold-500 relative text-darkNav"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Modal Bar */}
        <div className="sticky top-0 bg-darkNav text-white border-b-2 border-siteGold-500 px-4 py-3 flex items-center justify-between z-20">
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-sm font-bold text-darkNav bg-siteGold-500 hover:bg-siteGold-400 px-3.5 py-1.5 rounded-lg border border-siteGold-300 shadow-sm transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-darkNav" /> عودة للمقالات
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              title="نسخ رابط المقال"
              className="p-2 text-siteGold-300 hover:text-white hover:bg-siteGold-900 rounded-lg transition-colors"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
            </button>
            <button
              onClick={handlePrint}
              title="طباعة المقال"
              className="p-2 text-siteGold-300 hover:text-white hover:bg-siteGold-900 rounded-lg transition-colors"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-siteGold-400 hover:text-white hover:bg-siteGold-900 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 sm:p-10 space-y-6 max-h-[85vh] overflow-y-auto bg-gradient-to-b from-[#ffffff] via-[#faf4e8] to-[#f5ebd4]">
          {/* Header Meta */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              {post.categories && post.categories.map((cat, i) => (
                <span key={i} className="bg-siteRed-600 text-white px-3 py-1 rounded-full border border-siteGold-300 shadow-sm">
                  {cat}
                </span>
              ))}
              <span className="text-siteGold-600">•</span>
              <span className="flex items-center gap-1 text-siteGold-800 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-siteRed-600" /> {post.date}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-darkNav leading-tight border-b-2 border-siteGold-300 pb-4 text-center">
              {post.title}
            </h1>
          </div>

          {/* Featured Image */}
          {post.image && (
            <div className="w-full max-h-[420px] rounded-xl overflow-hidden bg-siteGold-100 border-2 border-siteGold-400 shadow">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          )}

          {/* Formatted Article Body */}
          <div 
            className="prose prose-lg max-w-none text-darkNav leading-relaxed text-base sm:text-lg space-y-4
                       [&>p]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:text-siteRed-600 [&>h2]:mt-6 [&>h2]:mb-3
                       [&>blockquote]:border-r-4 [&>blockquote]:border-siteGold-500 [&>blockquote]:bg-siteGold-100/70 [&>blockquote]:p-4 [&>blockquote]:rounded-l-lg [&>blockquote]:italic [&>blockquote]:text-darkNav
                       [&>img]:rounded-lg [&>img]:mx-auto [&>img]:max-h-[400px] [&>ul]:list-disc [&>ul]:pr-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Article Footer Tagline */}
          <div className="mt-8 pt-6 border-t-2 border-siteGold-300 bg-siteGold-100 p-4 rounded-xl flex items-center justify-between text-xs text-darkNav">
            <div>
              <p className="font-bold text-darkNav">مبادرة شبيبة الشرق الأوسط</p>
              <p className="font-mono text-siteGold-800 font-bold">Inîsiyatîfa Ciwanên Rojhilata Navîn</p>
            </div>
            <button 
              onClick={onClose} 
              className="bg-siteGold-500 text-darkNav border border-siteGold-600 px-5 py-2 rounded-lg font-bold hover:bg-siteGold-400 transition-colors shadow"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

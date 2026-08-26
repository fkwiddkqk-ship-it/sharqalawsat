import React, { useEffect } from 'react';
import { Calendar, Tag, Share2, Copy, Check, Printer, ArrowRight, BookOpen, Clock, ChevronLeft } from 'lucide-react';
import PostCard from '../components/PostCard';

export default function SinglePostPage({ post, allPosts, onBack, onSelectPost }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post]);

  if (!post) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Find 3 related posts matching same category
  const relatedPosts = allPosts.filter(p => 
    p.id !== post.id && 
    p.categories && post.categories &&
    p.categories.some(c => post.categories.includes(c))
  ).slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-bold text-stone-600 bg-white/80 p-3 rounded-xl border border-[#926027]/30 shadow-sm">
        <button onClick={onBack} className="text-[#926027] hover:underline">الرئيسية</button>
        <span>‹</span>
        <span className="text-stone-800">{post.categories ? post.categories[0] : 'مقالات'}</span>
        <span>‹</span>
        <span className="text-stone-500 truncate max-w-xs">{post.title}</span>
      </nav>

      {/* Main Single Article Container */}
      <article className="smooth-card rounded-3xl p-6 sm:p-10 space-y-8 bg-white border-2 border-[#926027]/40 shadow-xl">
        
        {/* Header Bar Actions */}
        <div className="flex items-center justify-between border-b border-[#926027]/20 pb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-[#926027] bg-[#f8f2e6] hover:bg-[#926027] hover:text-white px-4 py-2 rounded-xl border border-[#926027]/40 transition-colors shadow-sm"
          >
            <ArrowRight className="w-4 h-4" /> العودة للأرشيف
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              title="نسخ رابط المقال"
              className="p-2 text-[#926027] hover:bg-[#f8f2e6] rounded-lg transition-colors border border-[#926027]/30"
            >
              {copied ? <Check className="w-4.5 h-4.5 text-emerald-600" /> : <Copy className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={handlePrint}
              title="طباعة المقال"
              className="p-2 text-[#926027] hover:bg-[#f8f2e6] rounded-lg transition-colors border border-[#926027]/30"
            >
              <Printer className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Title Meta */}
        <div className="space-y-4 text-center sm:text-right">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-bold">
            {post.categories && post.categories.map((cat, idx) => (
              <span key={idx} className="bg-siteRed-600 text-white px-3.5 py-1 rounded-md shadow-sm">
                {cat}
              </span>
            ))}
            <span className="text-stone-400">•</span>
            <span className="flex items-center gap-1 text-stone-600 font-semibold">
              <Calendar className="w-3.5 h-3.5 text-siteRed-600" /> {post.date}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-darkNav leading-tight border-b-2 border-[#926027]/30 pb-4">
            {post.title}
          </h1>
        </div>

        {/* Featured Image */}
        {post.image && (
          <div className="w-full max-h-[460px] rounded-2xl overflow-hidden bg-stone-100 border-2 border-[#926027]/40 shadow-md">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        )}

        {/* Formatted Content */}
        <div 
          className="prose prose-lg max-w-none text-stone-900 leading-relaxed text-base sm:text-lg space-y-4
                     [&>p]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:text-siteRed-600 [&>h2]:mt-6 [&>h2]:mb-3
                     [&>blockquote]:border-r-4 [&>blockquote]:border-[#926027] [&>blockquote]:bg-[#f8f2e6] [&>blockquote]:p-4 [&>blockquote]:rounded-l-xl [&>blockquote]:italic [&>blockquote]:text-darkNav
                     [&>img]:rounded-xl [&>img]:mx-auto [&>img]:max-h-[420px] [&>ul]:list-disc [&>ul]:pr-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Post Footer Callout */}
        <div className="pt-6 border-t-2 border-[#926027]/30 bg-[#f8f2e6] p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-darkNav">
          <div>
            <p className="text-sm font-black text-[#926027]">مبادرة شبيبة الشرق الأوسط</p>
            <p className="font-mono text-stone-600 font-bold">Înîsiyatîfa Ciwanên Rojhilata Navîn</p>
          </div>
          <button 
            onClick={onBack}
            className="bg-[#926027] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#744719] transition-colors shadow border border-[#f5ba18]"
          >
            العودة لكافة المقالات
          </button>
        </div>

      </article>

      {/* Related Posts Grid Section */}
      {relatedPosts.length > 0 && (
        <section className="space-y-4 pt-6">
          <div className="flex items-center gap-2 border-b border-[#926027]/30 pb-2">
            <BookOpen className="w-5 h-5 text-[#926027]" />
            <h3 className="text-xl font-black text-darkNav">مقالات ذات صلة</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map(relPost => (
              <PostCard 
                key={relPost.id} 
                post={relPost} 
                onSelectPost={onSelectPost} 
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

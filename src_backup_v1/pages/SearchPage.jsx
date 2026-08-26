import React, { useEffect } from 'react';
import PostCard from '../components/PostCard';
import { Search, ArrowRight, XCircle } from 'lucide-react';

export default function SearchPage({ searchQuery, posts, onBack, onSelectPost, onClearSearch }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [searchQuery]);

  const results = posts.filter(post => {
    if (!searchQuery.trim()) return false;
    const q = searchQuery.trim().toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn text-darkNav">
      
      {/* Search Header Banner */}
      <div className="bg-[#23170d] text-white p-8 sm:p-10 rounded-3xl border-4 border-[#926027] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-right">
          <div className="inline-flex items-center gap-1.5 bg-[#926027] text-white text-xs px-3.5 py-1 rounded-full border border-[#f5ba18]">
            <Search className="w-3.5 h-3.5" /> البحث في الأرشيف
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-siteGold-400">
            نتائج البحث عن: "{searchQuery}"
          </h1>
          <p className="text-xs sm:text-sm text-siteGold-100 font-bold">
            تم العثور على {results.length} مقالاً ومستنداً موثقاً
          </p>
        </div>

        <button
          onClick={onClearSearch}
          className="flex items-center gap-1.5 text-xs font-bold text-darkNav bg-siteGold-500 hover:bg-siteGold-400 px-5 py-2.5 rounded-xl border border-siteGold-300 shadow-md transition-colors shrink-0"
        >
          <XCircle className="w-4 h-4 text-siteRed-700" /> إلغاء البحث ورؤية الكل
        </button>
      </div>

      {/* Results Grid */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      ) : (
        <div className="smooth-card rounded-3xl border-2 border-[#926027] p-12 text-center space-y-4 shadow-md bg-white max-w-2xl mx-auto">
          <Search className="w-12 h-12 text-[#926027] mx-auto" />
          <h3 className="text-xl font-black text-darkNav">عذراً، لم نجد نتائج مطابقة لـ "{searchQuery}"</h3>
          <p className="text-xs sm:text-sm text-stone-600 font-bold leading-relaxed">
            تأكد من كتابة الكلمات بشكل صحيح، أو ابحث بعبارات عامة مثل: "مبادرة"، "المرأة"، "أخوة الشعوب"، "بيان".
          </p>
          <button
            onClick={onClearSearch}
            className="bg-[#926027] text-white font-bold text-xs px-6 py-3 rounded-xl shadow border border-[#f5ba18] hover:bg-[#744719] transition-colors"
          >
            العودة لكافة المقالات
          </button>
        </div>
      )}

    </div>
  );
}

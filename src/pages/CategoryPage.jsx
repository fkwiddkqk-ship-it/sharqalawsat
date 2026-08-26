import React, { useState, useMemo, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { ArrowRight, Tag, Search, Filter } from 'lucide-react';

export default function CategoryPage({ categoryName, posts, onBack, onSelectPost }) {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryName]);

  const categoryPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCat = post.categories && post.categories.some(c => 
        c.trim().toLowerCase().includes(categoryName.trim().toLowerCase())
      );
      const matchesQ = !query || 
        post.title.toLowerCase().includes(query.toLowerCase()) || 
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      
      return matchesCat && matchesQ;
    });
  }, [posts, categoryName, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn text-darkNav">
      
      {/* Category Header Banner */}
      <div className="bg-[#23170d] text-white p-8 sm:p-10 rounded-3xl border-4 border-[#926027] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-right">
          <div className="inline-flex items-center gap-1.5 bg-[#926027] text-white text-xs px-3.5 py-1 rounded-full border border-[#f5ba18]">
            <Tag className="w-3.5 h-3.5" /> الأرشيف والبحوث
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-siteGold-400">
            قسم: {categoryName}
          </h1>
          <p className="text-xs sm:text-sm text-siteGold-100 font-bold">
            يتضمن {categoryPosts.length} منشوراً موثقاً في هذا الأرشيف
          </p>
        </div>

        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-darkNav bg-siteGold-500 hover:bg-siteGold-400 px-5 py-2.5 rounded-xl border border-siteGold-300 shadow-md transition-colors shrink-0"
        >
          <ArrowRight className="w-4 h-4" /> العودة للصفحة الرئيسية
        </button>
      </div>

      {/* Filter / Search Bar inside Category */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#926027]/30 shadow-sm">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder={`ابحث داخل قسم ${categoryName}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#f8f2e6] text-darkNav text-xs border border-[#926027]/40 rounded-xl py-2 pr-8 pl-3 focus:outline-none focus:border-[#926027]"
          />
          <Search className="w-4 h-4 text-[#926027] absolute right-2.5 top-2.5 pointer-events-none" />
        </div>

        <span className="text-xs font-bold text-stone-600">
          عرض {Math.min(visibleCount, categoryPosts.length)} من {categoryPosts.length} مقالاً
        </span>
      </div>

      {/* Posts Grid */}
      {categoryPosts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryPosts.slice(0, visibleCount).map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onSelectPost={onSelectPost}
              />
            ))}
          </div>

          {visibleCount < categoryPosts.length && (
            <div className="text-center pt-6">
              <button
                onClick={() => setVisibleCount(prev => prev + 12)}
                className="bg-[#926027] text-white hover:bg-[#744719] font-black px-8 py-3 rounded-xl shadow-md transition-all text-sm border border-[#f5ba18]"
              >
                تحميل المزيد من مقالات القسم
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="smooth-card rounded-2xl border-2 border-[#926027] p-12 text-center space-y-3 shadow-sm bg-white">
          <p className="text-lg font-black text-darkNav">لم يتم العثور على مقالات في هذا القسم</p>
          <p className="text-xs text-stone-600 font-bold">جرب البحث بكلمات مختلفة أو استعراض باقي الأقسام.</p>
          <button
            onClick={() => { setQuery(''); onBack(); }}
            className="bg-[#926027] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow border border-[#f5ba18]"
          >
            العودة لكافة الأقسام
          </button>
        </div>
      )}

    </div>
  );
}

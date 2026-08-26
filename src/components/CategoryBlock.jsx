import React from 'react';
import PostCard from './PostCard';
import { ArrowLeft, Layers } from 'lucide-react';
import { translations } from '../data/translations';

export default function CategoryBlock({ lang = 'ar', title, description, categoryName, posts, onSelectPost, onShowAllCategory }) {
  const t = translations[lang] || translations.ar;

  const categoryPosts = posts.filter(post => 
    post.categories && post.categories.some(cat => 
      cat.trim().toLowerCase().includes(categoryName.trim().toLowerCase())
    )
  ).slice(0, 3);

  if (categoryPosts.length === 0) return null;

  return (
    <section className="w-full space-y-6 my-14 pt-8 border-t-2 border-[#926027]/30">
      
      {/* Section Header with Logo Bronze Box */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-siteGold-300 pb-4">
        <div className="space-y-2">
          {/* Logo Bronze Box */}
          <div className="bg-[#926027] text-white font-black text-xs px-3.5 py-1 rounded-md border border-[#f5ba18] shadow-sm inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>{categoryName}</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-darkNav">
              {title}
            </h3>
            {description && <p className="text-xs sm:text-sm text-stone-600 font-bold mt-1">{description}</p>}
          </div>
        </div>

        {/* CoMinVi Signature Action Button */}
        <button
          onClick={() => onShowAllCategory(categoryName)}
          className="btn-cominvi btn-cominvi-primary text-xs px-5 py-2.5 self-start sm:self-auto shrink-0"
        >
          <span>{t.btnSeeAll}</span>
          <ArrowLeft className="w-3.5 h-3.5 text-siteGold-300 btn-arrow" />
        </button>
      </div>

      {/* 3 Grid Cards Side-by-Side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
        {categoryPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onSelectPost={onSelectPost}
          />
        ))}
      </div>

    </section>
  );
}

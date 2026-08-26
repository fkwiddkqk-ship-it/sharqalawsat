import React from 'react';
import { Calendar, Tag, ArrowLeft, Bookmark } from 'lucide-react';

export default function PostCard({ post, onSelectPost }) {
  const imageUrl = post.image || '/logo.png';
  const isLogoFallback = !post.image;

  return (
    <article 
      onClick={() => onSelectPost(post)}
      className="group smooth-card rounded-xl overflow-hidden flex flex-col cursor-pointer text-center"
    >
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden bg-siteGold-100 flex items-center justify-center border-b border-siteGold-300">
        <img 
          src={imageUrl} 
          alt={post.title}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            isLogoFallback ? 'object-contain p-8 bg-siteGold-50' : ''
          }`}
          onError={(e) => {
            e.target.src = '/logo.png';
            e.target.className = 'w-full h-full object-contain p-8 bg-siteGold-50';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-darkNav/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Category Badge (#ad2708 Red Accent) */}
        {post.categories && post.categories[0] && (
          <span className="absolute top-3 right-3 bg-siteRed-600 text-white font-black text-xs px-2.5 py-1 rounded-md shadow border border-siteGold-300">
            {post.categories[0]}
          </span>
        )}
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3 items-center text-center">
        <div className="space-y-2 w-full">
          <div className="flex items-center justify-center gap-2 text-xs text-siteGold-800 font-bold">
            <Calendar className="w-3.5 h-3.5 text-siteRed-600" />
            <span>{post.date}</span>
          </div>

          <h3 className="font-black text-darkNav text-base sm:text-lg leading-snug group-hover:text-siteRed-600 transition-colors line-clamp-2 text-center">
            {post.title}
          </h3>

          <p className="text-xs sm:text-sm text-siteGold-900/80 line-clamp-3 leading-relaxed text-center font-medium">
            {post.excerpt}
          </p>
        </div>

        {/* Card Footer (#bd914a Gold Accent) */}
        <div className="pt-3 border-t border-siteGold-200/80 w-full flex items-center justify-center text-xs text-darkNav font-black group-hover:translate-x-[-2px] transition-transform">
          <span className="flex items-center gap-1.5 bg-siteGold-100 hover:bg-siteGold-500 hover:text-darkNav px-3.5 py-1.5 rounded-lg border border-siteGold-400 transition-colors shadow-sm">
            اقرأ المقال الكامل <ArrowLeft className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

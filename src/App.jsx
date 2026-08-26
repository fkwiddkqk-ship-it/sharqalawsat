import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PrinciplesSection from './components/PrinciplesSection';
import StatsAndValuesSection from './components/StatsAndValuesSection';
import CategoryBlock from './components/CategoryBlock';
import PostCard from './components/PostCard';
import PostModal from './components/PostModal';
import Footer from './components/Footer';

// Page Views
import SinglePostPage from './pages/SinglePostPage';
import AboutPage from './pages/AboutPage';
import StatementPage from './pages/StatementPage';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

import postsData from './data/posts.json';
import { translations } from './data/translations';
import { getLiveSharqAlAwsatPosts, subscribeToSharqAlAwsatPosts } from './lib/supabase';

export default function App() {
  const [lang, setLang] = useState('ar'); // 'ar', 'ku', 'tr', 'en'
  const [viewMode, setViewMode] = useState('home'); // 'home', 'single', 'about', 'statement', 'category', 'search', 'contact', 'notfound'
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [posts, setPosts] = useState(postsData);

  const t = translations[lang] || translations.ar;

  // Update HTML document direction (RTL / LTR) dynamically based on selected language
  useEffect(() => {
    document.documentElement.dir = t.dir || 'rtl';
    document.documentElement.lang = lang;
  }, [lang, t]);

  // Format raw Supabase rows to post schema
  const formatSupabasePosts = (rawPosts) => {
    return rawPosts.map(p => ({
      id: p.id,
      title: p.title,
      excerpt: p.excerpt || p.title,
      content: p.content || p.excerpt || p.title,
      categories: [p.category || 'أخبار'],
      date: p.created_at ? new Date(p.created_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }) : '2026-08-26',
      image: p.image_url || '/logo.png',
      pdfUrl: p.pdf_url,
      author: p.author || 'مبادرة شبيبة الشرق الأوسط'
    }));
  };

  // Load posts dynamically from Supabase & subscribe to live updates
  useEffect(() => {
    async function initLivePosts() {
      const liveData = await getLiveSharqAlAwsatPosts();
      if (liveData && liveData.length > 0) {
        setPosts(formatSupabasePosts(liveData));
      }
    }

    initLivePosts();

    const unsubscribe = subscribeToSharqAlAwsatPosts((updatedData) => {
      if (updatedData && updatedData.length > 0) {
        setPosts(formatSupabasePosts(updatedData));
      }
    });

    return () => unsubscribe();
  }, []);

  const headlines = useMemo(() => {
    return posts.slice(0, 5).map(p => p.title);
  }, [posts]);

  // Handlers for switching views
  const handleGoHome = () => {
    setViewMode('home');
    setActiveCategory('all');
    setSearchQuery('');
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSinglePost = (post) => {
    setSelectedPost(post);
    setViewMode('single');
  };

  const handleOpenAbout = () => {
    setViewMode('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStatement = () => {
    setViewMode('statement');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategory = (catName) => {
    setActiveCategory(catName);
    setViewMode('category');
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query.trim() !== '') {
      setViewMode('search');
    } else {
      setViewMode('home');
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setViewMode('home');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f7f2e6] selection:bg-[#926027] selection:text-white transition-all">
      
      {/* Header Bar with Language Switcher */}
      <Header
        lang={lang}
        setLang={setLang}
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          if (cat === 'about_page') handleOpenAbout();
          else if (cat === 'statement_page') handleOpenStatement();
          else if (cat === 'all') handleGoHome();
          else handleOpenCategory(cat);
        }}
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
        onOpenAbout={handleOpenAbout}
        onOpenStatement={handleOpenStatement}
        recentHeadlines={headlines}
      />

      {/* RENDER DYNAMIC PAGES */}
      {viewMode === 'home' && (
        <>
          {/* Main Top Hero Section */}
          <Hero 
            lang={lang}
            onOpenAbout={handleOpenAbout} 
            onScrollToPosts={() => {
              const el = document.getElementById('sections-container');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* Homepage Categorized Sections */}
          <main id="sections-container" className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 space-y-16">
            <PrinciplesSection lang={lang} />

            {/* CoMinVi-Inspired Stats, Quote & Core Values Section */}
            <StatsAndValuesSection lang={lang} />

            <CategoryBlock
              lang={lang}
              title={t.secNewsTitle}
              description={t.secNewsDesc}
              categoryName="الأخبار"
              posts={posts}
              onSelectPost={handleOpenSinglePost}
              onShowAllCategory={handleOpenCategory}
            />

            <CategoryBlock
              lang={lang}
              title={t.secArticlesTitle}
              description={t.secArticlesDesc}
              categoryName="مقالات"
              posts={posts}
              onSelectPost={handleOpenSinglePost}
              onShowAllCategory={handleOpenCategory}
            />

            <CategoryBlock
              lang={lang}
              title={t.secLibraryTitle}
              description={t.secLibraryDesc}
              categoryName="المكتبة"
              posts={posts}
              onSelectPost={handleOpenSinglePost}
              onShowAllCategory={handleOpenCategory}
            />
          </main>
        </>
      )}

      {/* SINGLE POST PAGE */}
      {viewMode === 'single' && selectedPost && (
        <SinglePostPage
          lang={lang}
          post={selectedPost}
          allPosts={posts}
          onBack={handleGoHome}
          onSelectPost={handleOpenSinglePost}
        />
      )}

      {/* ABOUT PAGE ("ماهية المبادرة") */}
      {viewMode === 'about' && (
        <AboutPage
          lang={lang}
          onBack={handleGoHome}
          onOpenStatement={handleOpenStatement}
        />
      )}

      {/* STATEMENT PAGE ("البيان الختامي للمؤتمر") */}
      {viewMode === 'statement' && (
        <StatementPage
          lang={lang}
          onBack={handleGoHome}
        />
      )}

      {/* CATEGORY ARCHIVE PAGE */}
      {viewMode === 'category' && (
        <CategoryPage
          lang={lang}
          categoryName={activeCategory}
          posts={posts}
          onBack={handleGoHome}
          onSelectPost={handleOpenSinglePost}
        />
      )}

      {/* SEARCH RESULTS PAGE */}
      {viewMode === 'search' && (
        <SearchPage
          lang={lang}
          searchQuery={searchQuery}
          posts={posts}
          onBack={handleGoHome}
          onSelectPost={handleOpenSinglePost}
          onClearSearch={handleClearSearch}
        />
      )}

      {/* CONTACT PAGE */}
      {viewMode === 'contact' && (
        <ContactPage
          lang={lang}
          onBack={handleGoHome}
        />
      )}

      {/* 404 NOT FOUND PAGE */}
      {viewMode === 'notfound' && (
        <NotFoundPage
          lang={lang}
          onGoHome={handleGoHome}
        />
      )}

      {/* Solid Bronze Footer */}
      <Footer
        lang={lang}
        onOpenAbout={handleOpenAbout}
        onOpenStatement={handleOpenStatement}
        setActiveCategory={(cat) => {
          if (cat === 'all') handleGoHome();
          else handleOpenCategory(cat);
        }}
      />

    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Moon, Sun, Monitor, ShieldCheck, Mail, ArrowUpCircle, Info } from 'lucide-react';
import { POSTERS_DATA } from './data/posters';
import { Poster, FilterState, ViewLayout } from './types';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { PosterItem } from './components/PosterItem';
import { DetailView } from './components/DetailView';
import { AboutSection } from './components/AboutSection';

export default function App() {
  const [selectedPosterId, setSelectedPosterId] = useState<string | null>(null);
  const [layout, setLayout] = useState<ViewLayout>('grid');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    sortBy: 'year-desc',
  });

  const galleryRef = useRef<HTMLDivElement>(null);

  // Initialize Dark Mode Class list on document node
  useEffect(() => {
    // Default to dark mode for contemporary art-museum visual theme
    const savedMode = localStorage.getItem('archive-theme');
    if (savedMode === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('archive-theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('archive-theme', 'dark');
      setDarkMode(true);
    }
  };

  // Scroll to Gallery floors
  const handleScrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Handle intersection scroll states
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter & Sort Logic
  const filteredPosters = POSTERS_DATA.filter((poster) => {
    const matchesSearch =
      poster.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      poster.artist.toLowerCase().includes(filters.search.toLowerCase()) ||
      poster.category.toLowerCase().includes(filters.search.toLowerCase()) ||
      (poster.description && poster.description.toLowerCase().includes(filters.search.toLowerCase()));

    const matchesCategory =
      filters.category === 'All' || poster.category === filters.category;

    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (filters.sortBy === 'year-desc') {
      return b.year - a.year;
    }
    if (filters.sortBy === 'year-asc') {
      return a.year - b.year;
    }
    if (filters.sortBy === 'title-asc') {
      return a.title.localeCompare(b.title);
    }
    if (filters.sortBy === 'title-desc') {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  // Cycle navigation inside Detail View
  const handlePrevPoster = () => {
    if (!selectedPosterId) return;
    const currentIndex = filteredPosters.findIndex((p) => p.id === selectedPosterId);
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + filteredPosters.length) % filteredPosters.length;
    setSelectedPosterId(filteredPosters[prevIndex].id);
  };

  const handleNextPoster = () => {
    if (!selectedPosterId) return;
    const currentIndex = filteredPosters.findIndex((p) => p.id === selectedPosterId);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % filteredPosters.length;
    setSelectedPosterId(filteredPosters[nextIndex].id);
  };

  const currentSelectedPoster = POSTERS_DATA.find((p) => p.id === selectedPosterId) || null;

  // Render a list of categories currently being filtered or empty fallback
  const totalCategories = ['All', ...Array.from(new Set(POSTERS_DATA.map((p) => p.category)))];

  return (
    <div className="min-h-screen bg-[#F9F9FB] dark:bg-[#0B0B0C] text-black dark:text-white transition-colors duration-700 font-sans antialiased relative">
      
      {/* 1. Immersive Hero Landing Floor */}
      <HeroSection 
        onScrollToGallery={handleScrollToGallery} 
        totalCategoriesCount={totalCategories.length} 
      />

      {/* 2. Primary Exhibition Floor */}
      <main 
        ref={galleryRef}
        id="exhibition-floor"
        className="w-full relative min-h-screen bg-[#F0F0F3]/40 dark:bg-[#0B0B0C] transition-colors duration-700"
      >
        {/* Exhibition Header & Theme switch controller */}
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-black/5 dark:border-white/5">
          <div className="space-y-1">
            <span className="font-mono text-[9px] tracking-widest text-[#FF2A00] font-extrabold uppercase">
              Section 02 // Active Core
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-[#1C1C1E] dark:text-[#ECECED]">
              ARCHIVE FLOOR
            </h2>
          </div>

          {/* Theme Dynamic Toggle Swapper */}
          <button
            onClick={toggleTheme}
            id="theme-swapper-btn"
            title="Toggle contrast mode"
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 dark:hover:border-white/20 bg-white dark:bg-[#151517] shadow-xs cursor-pointer text-xs font-mono tracking-wider uppercase transition-all duration-300 active:scale-95 text-black/75 dark:text-white/75"
          >
            {darkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-500 animate-[spin_8s_linear_infinite]" />
                <span>Expose Light grid</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>Deploy Dark gallery</span>
              </>
            )}
          </button>
        </div>

        {/* 3. Filter control deck */}
        <FilterBar
          filters={filters}
          onFiltersChange={setFilters}
          layout={layout}
          onLayoutChange={setLayout}
          totalFilteredCount={filteredPosters.length}
        />

        {/* 4. Filtered Posters Grid Room */}
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-12">
          <AnimatePresence mode="popLayout">
            {filteredPosters.length > 0 ? (
              <motion.div
                key={`gallery-${layout}-${filters.category}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`
                  ${layout === 'grid' && 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'}
                  ${layout === 'cards' && 'grid grid-cols-1 lg:grid-cols-2 gap-8'}
                  ${layout === 'list' && 'flex flex-col border border-black/5 dark:border-white/5 rounded-2xl bg-white dark:bg-[#0E0E10] overflow-hidden shadow-xs divide-y divide-black/5 dark:divide-white/5'}
                `}
              >
                {filteredPosters.map((poster) => (
                  <PosterItem
                    key={poster.id}
                    poster={poster}
                    layout={layout}
                    onSelect={() => setSelectedPosterId(poster.id)}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full py-24 flex flex-col items-center justify-center text-center border border-dashed border-black/10 dark:border-white/15 rounded-3xl"
              >
                <div className="w-12 h-12 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-black/50 dark:text-white/50 mb-4 bg-black/[0.01] dark:bg-white/[0.01]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-mono tracking-wider font-bold text-black/80 dark:text-white/80 uppercase">
                  No matching files found
                </h3>
                <p className="text-xs text-black/45 dark:text-white/45 max-w-xs mt-2 font-mono">
                  No records within this database room match the input credentials. Try clearing query fields.
                </p>
                <button
                  onClick={() => setFilters({ search: '', category: 'All', sortBy: 'year-desc' })}
                  id="reset-query-btn"
                  className="mt-6 px-5 py-2.5 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-wider rounded-lg font-bold hover:scale-103 active:scale-97 transition-all cursor-pointer"
                >
                  Reset Core Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* 5. About / Curatorial Statements Section */}
      <AboutSection />

      {/* 6. Footer Meta Section */}
      <footer className="w-full bg-[#FAFAF9] dark:bg-[#060607] border-t border-black/5 dark:border-white/5 py-12 px-6 md:px-12 text-center text-[#666] dark:text-[#9A9A9A]">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px] tracking-wider uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>EXHIBITION SYSTEM: OK // REVISION 2026</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              LICENSED UNDER APACHE-2.0
            </span>
            <span className="hidden sm:inline">•</span>
            <span>GRID SYSTEM v1.3</span>
          </div>

          <div className="flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5 text-[#FF2A00]" />
            <span>EEELDY@GMAIL.COM</span>
          </div>
        </div>
      </footer>

      {/* 7. Fullscreen Interactive Detail overlay View */}
      <AnimatePresence>
        {selectedPosterId && currentSelectedPoster && (
          <DetailView
            poster={currentSelectedPoster}
            onClose={() => setSelectedPosterId(null)}
            onPrev={handlePrevPoster}
            onNext={handleNextPoster}
          />
        )}
      </AnimatePresence>

      {/* 8. Floating Scroll to Top button indicator */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            id="back-to-top-gadget"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-black/90 dark:bg-white text-white dark:text-black hover:bg-[#FF2A00] dark:hover:bg-[#FF2A00] dark:hover:text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-all text-xs font-mono font-extrabold"
            title="Scroll back to top ceiling"
          >
            <ArrowUpCircle className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Archive, ArrowDown, Compass, ScrollText } from 'lucide-react';
import { POSTERS_DATA } from '../data/posters';

interface HeroSectionProps {
  onScrollToGallery: () => void;
  totalCategoriesCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToGallery,
  totalCategoriesCount,
}) => {
  const years = POSTERS_DATA.map(p => p.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  return (
    <section 
      id="archive-immersive-hero"
      className="relative min-h-screen w-full flex flex-col justify-between p-6 md:p-12 lg:p-16 overflow-hidden bg-[#F9F9FB] dark:bg-[#0B0B0C] transition-colors duration-700"
    >
      {/* Decorative Grid Mesh Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Top Navigation Row (Minimalist Chrome) */}
      <div className="relative w-full flex items-center justify-between z-10">
        <motion.div 
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-black dark:bg-white flex items-center justify-center font-mono text-xs text-white dark:text-black font-bold ring-4 ring-black/5 dark:ring-white/5">
            PA
          </div>
          <span className="font-mono text-xs tracking-widest font-bold text-black dark:text-white uppercase">
            Poster Archive // SYSTEM 1.0b
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:flex items-center gap-8 font-mono text-[10px] tracking-widest text-[#66666F] dark:text-[#9A9A9A] uppercase"
        >
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Exhibition Active</span>
          </div>
          <span className="hidden md:inline">Curated: eeeldy@gmail.com</span>
          <span>Weimar — Zürich — Basel</span>
        </motion.div>
      </div>

      {/* Main Symmetrical/Asymmetrical Typographic Display */}
      <div className="relative my-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 pt-16 pb-12 z-10 w-full max-w-7xl mx-auto">
        <div className="w-full lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1"
          >
            <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-[#FF2A00] uppercase font-bold">
              Contemporary Typographic Curation
            </span>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter text-[#1C1C1E] dark:text-[#ECECED] leading-[0.85]">
              POSTER<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-[#FF2A00] to-yellow-500 dark:from-yellow-400 dark:via-[#FF2A00] dark:to-orange-500">ARCHIVE.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-sm sm:text-base md:text-lg text-black/60 dark:text-white/60 font-sans max-w-xl leading-relaxed font-normal"
          >
            A high-fidelity digital repository exploring modernist structural paradigms. From Basel's mathematical grid systems to brutalist risograph anomalies, each work acts as a manifesto of visual space, color, and typographical rhythm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={onScrollToGallery}
              id="hero-explore-btn"
              className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#1C1C1E] dark:bg-white text-white dark:text-black text-xs font-mono tracking-wider uppercase font-bold cursor-pointer hover:bg-[#FF2A00] dark:hover:bg-[#FF2A00] dark:hover:text-white transition-all duration-300 shadow-sm"
            >
              <Compass className="w-4 h-4 transition-transform group-hover:rotate-45 duration-300" />
              <span>Explore Collection</span>
            </button>
            <a 
              href="#curator-statement" 
              className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-black dark:text-white text-xs font-mono tracking-wider uppercase transition-all duration-300"
            >
              <ScrollText className="w-4 h-4" />
              <span>Statement</span>
            </a>
          </motion.div>
        </div>

        {/* Live Exhibition Dashboard Stats - Swiss Style Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4 w-full lg:w-96 p-6 border border-black/10 dark:border-white/10 rounded-lg bg-black/[0.01] dark:bg-white/[0.01]/[0.02] backdrop-blur-sm self-start font-mono"
        >
          <div className="p-4 border-b border-r border-black/5 dark:border-white/5 space-y-1">
            <div className="text-[10px] tracking-wider text-black/40 dark:text-white/40 uppercase">Total Artifacts</div>
            <div className="text-3xl font-extrabold text-black dark:text-white">{POSTERS_DATA.length}</div>
            <div className="text-[9px] text-[#FF2A00] uppercase font-bold">Cataloged</div>
          </div>
          
          <div className="p-4 border-b border-black/5 dark:border-white/5 space-y-1">
            <div className="text-[10px] tracking-wider text-black/40 dark:text-white/40 uppercase">Eras Displayed</div>
            <div className="text-3xl font-extrabold text-black dark:text-white">{minYear}—{maxYear}</div>
            <div className="text-[9px] text-black/50 dark:text-white/50 uppercase">Chronology</div>
          </div>

          <div className="p-4 border-r border-black/5 dark:border-white/5 space-y-1">
            <div className="text-[10px] tracking-wider text-black/40 dark:text-white/40 uppercase">Design Schools</div>
            <div className="text-3xl font-extrabold text-black dark:text-white">{totalCategoriesCount - 1}</div>
            <div className="text-[9px] text-black/50 dark:text-white/50 uppercase">Categories</div>
          </div>

          <div className="p-4 space-y-1">
            <div className="text-[10px] tracking-wider text-black/40 dark:text-white/40 uppercase">Format</div>
            <div className="text-3xl font-extrabold text-black dark:text-white">SVG</div>
            <div className="text-[9px] text-[#FF2A00] uppercase font-bold">Vector Quality</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Mouse drag hint or scroll anchor and metadata */}
      <div className="relative w-full flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-black/5 dark:border-white/5 pt-6 z-10">
        <div className="flex items-center gap-3">
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            onClick={onScrollToGallery}
            className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 dark:hover:border-white/30 cursor-pointer flex items-center justify-center text-black dark:text-white bg-transparent"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
          <span className="font-mono text-[10px] tracking-widest text-[#66666F] dark:text-[#9A9A9A] uppercase">
            Scroll down to enter exhibition floor
          </span>
        </div>

        <div className="font-mono text-[9px] text-black/40 dark:text-white/45 uppercase tracking-[0.16em] flex items-center gap-4">
          <span>Resolution: INFINITE px</span>
          <span>•</span>
          <span>Grid Aligned</span>
        </div>
      </div>
    </section>
  );
};

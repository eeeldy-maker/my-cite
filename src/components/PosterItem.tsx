import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Maximize2, Tag, Ruler } from 'lucide-react';
import { Poster, ViewLayout } from '../types';
import { ProceduralPoster } from './ProceduralPoster';

interface PosterItemProps {
  poster: Poster;
  layout: ViewLayout;
  onSelect: () => void;
}

export const PosterItem: React.FC<PosterItemProps> = ({
  poster,
  layout,
  onSelect,
}) => {
  const { title, year, category, artist, dimensions, colors, description } = poster;
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // 1. Grid Layout Rendering
  if (layout === 'grid') {
    return (
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        layoutId={`poster-container-${poster.id}`}
        onClick={onSelect}
        className="group relative flex flex-col items-stretch p-4 bg-white dark:bg-[#121214] border border-black/[0.05] dark:border-white/[0.05] rounded-2xl cursor-pointer hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-[#000000]/50 transition-all duration-500"
      >
        {/* Poster Stage */}
        <div className="relative aspect-[1/1.4] w-full overflow-hidden rounded-xl bg-black/5 dark:bg-white/5">
          <ProceduralPoster 
            poster={poster} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" 
          />
          
          {/* Seamless interactive glass sheet on hover */}
          <div className="absolute inset-0 bg-black/40 dark:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
            <span className="self-end rounded-full p-2.5 bg-white/10 backdrop-blur-md text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300 hover:bg-[#FF2A00] hover:border-[#FF2A00]">
              <Maximize2 className="w-4 h-4" />
            </span>
            
            <div className="space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-mono text-[9px] tracking-widest text-[#FF4500] bg-white px-2 py-0.5 rounded-sm font-semibold uppercase">
                {category}
              </span>
              <p className="text-white text-xs font-mono font-medium opacity-80 mt-1">
                {dimensions} • {artist}
              </p>
            </div>
          </div>
        </div>

        {/* Poster Label Info (Clean Swiss Labeling) */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="space-y-1 max-w-[80%]">
            <h3 className="font-display font-black text-sm text-[#1C1C1E] dark:text-[#ECECED] tracking-tight group-hover:text-[#FF2A00] transition-colors uppercase leading-none">
              {title}
            </h3>
            <p className="text-xs font-sans text-black/50 dark:text-white/50 truncate font-semibold leading-none pt-1">
              {artist}
            </p>
          </div>
          <span className="font-mono text-xs font-bold px-2 py-1 bg-black/[0.04] dark:bg-white/[0.05] rounded text-black/60 dark:text-white/60">
            {year}
          </span>
        </div>
      </motion.div>
    );
  }

  // 2. Bento Cards Exhibition Layout
  if (layout === 'cards') {
    return (
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        layoutId={`poster-container-${poster.id}`}
        onClick={onSelect}
        className="group relative flex flex-col md:flex-row items-stretch gap-6 p-6 bg-white dark:bg-[#121214] border border-black/5 dark:border-white/5 rounded-2xl cursor-pointer hover:shadow-2xl hover:border-black/15 dark:hover:border-white/15 transition-all duration-500 overflow-hidden"
      >
        {/* Poster Canvas left side */}
        <div className="w-full md:w-44 lg:w-48 aspect-[1/1.4] shrink-0 overflow-hidden rounded-xl bg-black/5 dark:bg-white/5 self-center">
          <ProceduralPoster 
            poster={poster} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104" 
          />
        </div>

        {/* Detailed curatorial text pane on the right side */}
        <div className="flex flex-col justify-between flex-1 py-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-wider font-bold text-[#FF2A00] bg-[#FF2A00]/10 px-2 py-1 rounded">
                {category.toUpperCase()}
              </span>
              <span className="font-mono text-xs font-bold text-black/40 dark:text-white/40">
                REF#0{poster.id}
              </span>
            </div>

            <h3 className="text-xl font-display font-extrabold text-[#1C1C1E] dark:text-[#ECECED] tracking-tight group-hover:text-[#FF2A00] transition-all uppercase leading-tight">
              {title}
            </h3>

            <p className="text-xs text-black/50 dark:text-white/50 font-sans line-clamp-3 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-black/[0.05] dark:border-white/[0.05] grid grid-cols-2 gap-4 font-mono text-[10px]">
            <div>
              <span className="text-black/45 dark:text-white/45 block font-bold">ARTIST</span>
              <span className="text-black/80 dark:text-white/80 uppercase mt-0.5 block truncate font-bold">{artist}</span>
            </div>
            <div>
              <span className="text-black/45 dark:text-white/45 block font-bold">DIMENSIONS / YEAR</span>
              <span className="text-black/80 dark:text-white/80 block mt-0.5 font-bold">{dimensions} // {year}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // 3. Editorial List View (Interactive Row)
  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      layoutId={`poster-container-${poster.id}`}
      onClick={onSelect}
      className={`group relative w-full flex flex-col md:flex-row items-start md:items-center justify-between py-5 px-6 border-b border-black/5 dark:border-white/5 cursor-pointer transition-colors duration-300 hover:bg-black/[0.02] dark:hover:bg-white/[0.01]`}
    >
      {/* Absolute overlay color panel that transitions beautifully on select */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-1.5 bg-transparent group-hover:bg-[#FF2A00] transition-colors" 
        style={{ content: "''" }}
      />

      <div className="flex flex-col md:flex-row items-baseline md:items-center gap-4 md:gap-8 flex-1">
        {/* Year Label */}
        <span className="w-12 font-mono text-xs font-bold text-black/40 dark:text-white/40">
          '{year.toString().slice(-2)}
        </span>

        {/* Title and Category */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="font-display font-extrabold text-sm sm:text-base text-[#1C1C1E] dark:text-[#ECECED] tracking-tight group-hover:text-[#FF2A00] transition-colors uppercase leading-none">
            {title}
          </h3>
          <span className="font-mono text-[9px] tracking-wide text-black/40 dark:text-white/40 block md:hidden mt-1 uppercase font-bold">
            {category}
          </span>
        </div>
      </div>

      {/* Grid columns of data for desktop list table */}
      <div className="hidden md:flex items-center gap-12 text-xs font-mono text-black/60 dark:text-white/60">
        <span className="w-40 truncate uppercase font-semibold">{artist}</span>
        <span className="w-36 font-semibold">{category}</span>
        <span className="w-24 text-right pr-4 font-semibold">{dimensions}</span>
      </div>

      {/* Floating Dynamic Poster Preview on Hover (Gives an immersive desktop UX) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="hidden md:block absolute right-32 top-[-140px] z-30 w-44 aspect-[1/1.4] rounded-xl overflow-hidden pointer-events-none shadow-2xl border-4 border-white dark:border-[#1E1E20] bg-white dark:bg-[#1E1E20]"
          >
            <ProceduralPoster poster={poster} className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

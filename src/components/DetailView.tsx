import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ArrowRight, Download, Eye, MapPin, Grid2X2, Cpu, FileImage, Layers } from 'lucide-react';
import { Poster } from '../types';
import { ProceduralPoster } from './ProceduralPoster';

interface DetailViewProps {
  poster: Poster | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({
  poster,
  onClose,
  onPrev,
  onNext,
}) => {
  // Bind Keyboard Navigation for premium and immersive desk experience
  useEffect(() => {
    if (!poster) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [poster, onClose, onPrev, onNext]);

  // Lock scroll when detail view open
  useEffect(() => {
    if (poster) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [poster]);

  if (!poster) return null;

  return (
    <AnimatePresence>
      <div 
        id={`detail-overlay-${poster.id}`}
        className="fixed inset-0 z-50 flex items-stretch justify-center bg-black/60 dark:bg-black/90 backdrop-blur-xl overflow-hidden p-0 md:p-4 lg:p-6"
      >
        {/* Full Clickable BG to Dim Close */}
        <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

        {/* Immersive Window Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative w-full max-w-6xl bg-[#F9F9FB] dark:bg-[#0C0C0E] border border-black/10 dark:border-white/10 rounded-none md:rounded-2xl shadow-2xl flex flex-col lg:flex-row items-stretch overflow-hidden z-10 w-full"
        >
          {/* Main Visual Display (Left Pane) */}
          <div className="relative flex-1 bg-[#F0F0F3] dark:bg-[#060607] flex items-center justify-center p-6 md:p-12 overflow-hidden border-r border-black/5 dark:border-white/5">
            {/* Visual Grid Backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#80808010_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Poster Canvas container */}
            <motion.div 
              key={poster.id}
              initial={{ opacity: 0, scale: 0.95, rotate: -0.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 150 }}
              className="relative w-full max-w-[420px] aspect-[1/1.4] shadow-2xl dark:shadow-black/70 rounded-md overflow-hidden bg-white select-none group"
            >
              <ProceduralPoster poster={poster} isDetailed={true} className="w-full h-full" />

              {/* Holographic or Overlay Crop Mark Guidelines on Hover */}
              <div className="absolute inset-0 border border-[#FF2A00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute top-2 left-2 font-mono text-[8px] text-[#FF2A00]">CROP_ALIGN_01</div>
                <div className="absolute bottom-2 right-2 font-mono text-[8px] text-[#FF2A00]">SYS_VTR_2026</div>
              </div>
            </motion.div>

            {/* Floating Quick Action Overlay Buttons (Prev, Next, Close) */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none z-20">
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  onClick={onPrev}
                  title="Previous Poster (ArrowLeft)"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 hover:border-[#FF2A00] dark:hover:border-[#FF2A00] bg-white/70 dark:bg-black/60 backdrop-blur-md text-black/70 dark:text-white/70 hover:text-[#FF2A00] flex items-center justify-center cursor-pointer transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={onNext}
                  title="Next Poster (ArrowRight)"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 hover:border-[#FF2A00] dark:hover:border-[#FF2A00] bg-white/70 dark:bg-black/60 backdrop-blur-md text-black/70 dark:text-white/70 hover:text-[#FF2A00] flex items-center justify-center cursor-pointer transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  title="Close (Escape)"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 hover:border-[#FF2A00] dark:hover:border-[#FF2A00] bg-white/70 dark:bg-black/60 backdrop-blur-md text-black/80 dark:text-white/80 hover:text-[#FF2A00] flex items-center justify-center cursor-pointer transition-all duration-300 shadow-sm hover:scale-105"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Floating Color Swatches Array readout info */}
            <div className="absolute bottom-6 left-6 right-6 hidden md:flex items-center justify-between z-20 pointer-events-none">
              <div className="flex items-center gap-1.5 pointer-events-auto bg-white/60 dark:bg-black/50 p-2 rounded-xl backdrop-blur-sm border border-black/5 dark:border-white/5">
                {poster.colors.map((color, i) => (
                  <div key={i} className="group relative flex items-center gap-1">
                    <div 
                      className="w-5.5 h-5.5 rounded-md border border-white/20 shadow-xs cursor-pointer hover:scale-110 transition-transform" 
                      style={{ backgroundColor: color }} 
                      title={color}
                    />
                  </div>
                ))}
                <span className="font-mono text-[9px] text-[#444] dark:text-[#ccc] px-1 font-bold">PALETTE ANALYST</span>
              </div>

              <div className="font-mono text-[8px] text-black/40 dark:text-white/40 uppercase tracking-widest">
                Exhib: S.Schmid / Weimar-Basel system
              </div>
            </div>
          </div>

          {/* Curatorial and Technical Specs Pane (Right Side) */}
          <div className="w-full lg:w-96 shrink-0 flex flex-col justify-between overflow-y-auto no-scrollbar max-h-full p-6 md:p-8 lg:p-10 select-text">
            {/* Header / School Designation */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-4">
                <span className="font-mono text-[10px] tracking-widest font-extrabold text-[#FF2A00] uppercase">
                  {poster.category}
                </span>
                <span className="font-mono text-xs text-black/40 dark:text-white/40">
                  {poster.year} // CATALOG_0{poster.id}
                </span>
              </div>

              {/* Title Segment */}
              <motion.div 
                key={`title-${poster.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <h2 className="text-3xl md:text-4xl font-display font-black text-[#1C1C1E] dark:text-[#ECECED] tracking-tight leading-none uppercase">
                  {poster.title}
                </h2>
                <div className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 font-sans font-semibold pt-1">
                  <span>{poster.artist}</span>
                </div>
              </motion.div>

              {/* Curatorial Bio/Statement Paragraphs */}
              <motion.div 
                key={`desc-${poster.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-xs text-black/60 dark:text-white/60 font-sans leading-relaxed space-y-3 pt-2"
              >
                <p>{poster.description}</p>
              </motion.div>

              {/* Detailed Technical Dimensions Metadata Table */}
              <div className="border-t border-b border-black/5 dark:border-white/5 py-4 my-6 space-y-2.5 font-mono text-[10px]">
                <div className="flex justify-between items-center">
                  <span className="text-black/45 dark:text-white/45">MEDIUM</span>
                  <span className="text-black dark:text-white uppercase font-bold">{poster.medium}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-black/45 dark:text-white/45">DIMENSIONS</span>
                  <span className="text-black dark:text-white font-bold">{poster.dimensions}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-black/45 dark:text-white/45">LOCATION</span>
                  <span className="text-black dark:text-white font-bold flex items-center gap-1 truncate">
                    <MapPin className="w-2.5 h-2.5 text-[#FF2A00]" />
                    {poster.location}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-black/45 dark:text-white/45">VECTOR RENDER</span>
                  <span className="text-emerald-500 font-bold flex items-center gap-1 uppercase">
                    <Cpu className="w-2.5 h-2.5" />
                    Procedural SVG
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Client instructions for replacing images locally (Requested feature!) */}
            <div className="mt-8 bg-black/[0.03] dark:bg-white/[0.03] p-4 rounded-xl border border-black/5 dark:border-white/5 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <Layers className="w-4 h-4" />
                <h4 className="text-[10px] font-mono tracking-wider font-extrabold uppercase">Replacing Graphic Assets</h4>
              </div>
              <p className="text-[10px] text-black/50 dark:text-white/50 leading-relaxed font-sans">
                To replace this vector simulation with your own physical screenprint file, complete these straightforward steps:
              </p>
              <ol className="list-decimal list-inside text-[9px] text-black/60 dark:text-white/60 space-y-1 font-mono leading-relaxed">
                <li>Create a folder at <code className="bg-black/10 dark:bg-white/10 px-1 rounded">/public/posters/</code></li>
                <li>Place your image file (e.g. <code className="bg-black/10 dark:bg-white/10 px-1 rounded">my_poster.jpg</code>) inside it</li>
                <li>Open <code className="bg-black/10 dark:bg-white/10 px-1 rounded">/src/data/posters.ts</code></li>
                <li>Set the <code className="bg-black/10 dark:bg-white/10 px-1">image</code> parameter of draft <code className="text-[#FF2A00]">"{poster.id}"</code> to <code className="bg-black/10 dark:bg-white/10 px-1 rounded">"/posters/my_poster.jpg"</code></li>
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

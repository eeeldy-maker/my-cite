import React from 'react';
import { BookOpen, HelpCircle, Key, RefreshCw, Layers, Sparkles } from 'lucide-react';
import { EXHIBITION_STATEMENT } from '../data/posters';

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="curator-statement"
      className="w-full bg-white dark:bg-[#080809] border-t border-black/5 dark:border-white/5 py-16 md:py-24 px-6 md:px-12 transition-colors duration-500"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Curatorial Bio (Left Side) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2.5 text-[#FF2A00]">
            <BookOpen className="w-5 h-5" />
            <span className="font-mono text-xs tracking-widest font-bold uppercase">Curatorial Philosophy</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-black text-[#1C1C1E] dark:text-[#ECECED] tracking-tight leading-tight uppercase">
            FORM, FUNCTION, AND RHYTHM IN FLAT SPACE
          </h2>

          <div className="text-black/60 dark:text-white/60 font-sans text-sm md:text-base leading-relaxed space-y-4 max-w-2xl">
            {EXHIBITION_STATEMENT.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Dynamic Instructional Guides & Style glossary (Right bento blocks) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 md:p-8 rounded-2xl bg-[#F4F4F7] dark:bg-[#121214] border border-black/5 dark:border-white/5 space-y-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-black dark:text-white">
              <Layers className="w-4 h-4 text-[#FF2A00]" />
              <h3 className="font-display font-black text-sm tracking-tight uppercase">
                SCHOOL SPECS GLOSSARY
              </h3>
            </div>

            <div className="space-y-4 font-mono text-[11px] leading-relaxed">
              <div className="border-b border-black/5 dark:border-white/5 pb-2.5">
                <span className="text-[#FF2A00] font-bold block uppercase pb-0.5">Swiss Modernism</span>
                <span className="text-black/60 dark:text-white/60">Systematic math grids, sans-serif, intense asymmetry, and functional hierarchy.</span>
              </div>
              <div className="border-b border-black/5 dark:border-white/5 pb-2.5">
                <span className="text-blue-500 font-bold block uppercase pb-0.5">Bauhaus</span>
                <span className="text-black/60 dark:text-white/60">Integrating art with craft, primary geometric forms (triangles, circles), and stark industrial materials.</span>
              </div>
              <div className="border-b border-black/5 dark:border-white/5 pb-2.5">
                <span className="text-emerald-500 font-bold block uppercase pb-0.5">Minimalism</span>
                <span className="text-black/60 dark:text-white/60">Negative breath space ('Ma'), structural hairline elements, and geometric simplification.</span>
              </div>
              <div className="border-b border-black/5 dark:border-white/5 pb-2.5">
                <span className="text-purple-500 font-bold block uppercase pb-0.5">Brutalisme</span>
                <span className="text-black/60 dark:text-white/60">Raw text blocks, monospace annotations, high-visibility hazard neon orange accents, and structural repetition.</span>
              </div>
            </div>
          </div>

          {/* Quick Guide to developer usage */}
          <div className="p-6 md:p-8 rounded-2xl border border-black/10 dark:border-white/10 space-y-4">
            <div className="flex items-center gap-2.5 text-black dark:text-white">
              <HelpCircle className="w-4 h-4 text-[#FF2A00]" />
              <h3 className="font-display font-medium text-xs tracking-wider uppercase font-bold">
                MUSEUM VISITATION CONTROLS
              </h3>
            </div>
            
            <ul className="space-y-2 font-mono text-[10px] text-black/60 dark:text-white/60 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#FF2A00] font-bold">⌨ KEYBOARD:</span>
                <span>Use <kbd className="bg-black/5 dark:bg-white/10 px-1 rounded font-bold">←</kbd> and <kbd className="bg-black/5 dark:bg-white/10 px-1 rounded font-bold">→</kbd> arrow keys to slide between posters inside detail view. Press <kbd className="bg-black/5 dark:bg-white/10 px-1 rounded font-bold">ESC</kbd> to exit.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF2A00] font-bold">🔍 ZOOM VIEW:</span>
                <span>Clicking on a poster opens a high-fidelity display containing custom canvas calculations.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF2A00] font-bold">🌓 SYSTEMS:</span>
                <span>Toggle the dark mode switch at the top-right of the gallery to explore high-contrast grids.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

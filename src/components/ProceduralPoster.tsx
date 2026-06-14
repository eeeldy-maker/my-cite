import React from 'react';
import { Poster } from '../types';

interface ProceduralPosterProps {
  poster: Poster;
  className?: string;
  isDetailed?: boolean;
}

export const ProceduralPoster: React.FC<ProceduralPosterProps> = ({
  poster,
  className = '',
  isDetailed = false,
}) => {
  const { title, year, colors, proceduralId, artist, category } = poster;

  // Render the local image if it exists and is requested, otherwise render the custom procedural SVG design
  if (poster.image && !poster.image.startsWith('procedural://')) {
    return (
      <div className={`relative w-full h-full bg-[#121212] flex items-center justify-center overflow-hidden ${className}`}>
        <img
          src={poster.image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none transition-transform duration-700 hover:scale-105"
        />
      </div>
    );
  }

  // Set up rendering for different procedural poster styles
  const renderProceduralContent = () => {
    switch (proceduralId) {
      case 'swiss-grids':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full font-sans" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[2]} />
            
            {/* Fine Grid Lines */}
            <g opacity="0.08" stroke={colors[1]} strokeWidth="0.5">
              <line x1="40" y1="0" x2="40" y2="560" />
              <line x1="120" y1="0" x2="120" y2="560" />
              <line x1="200" y1="0" x2="200" y2="560" />
              <line x1="280" y1="0" x2="280" y2="560" />
              <line x1="360" y1="0" x2="360" y2="560" />
              
              <line x1="0" y1="40" x2="400" y2="40" />
              <line x1="0" y1="120" x2="400" y2="120" />
              <line x1="0" y1="200" x2="400" y2="200" />
              <line x1="0" y1="280" x2="400" y2="280" />
              <line x1="0" y1="360" x2="400" y2="360" />
              <line x1="0" y1="440" x2="400" y2="440" />
              <line x1="0" y1="520" x2="400" y2="520" />
            </g>

            {/* Asymmetrical Layout Blocks */}
            <rect x="40" y="120" width="160" height="12" fill={colors[0]} />
            <rect x="280" y="440" width="80" height="80" fill={colors[1]} />
            
            {/* Core Graphic Elements */}
            <g transform="translate(40, 200)">
              <circle cx="160" cy="80" r="120" stroke={colors[0]} strokeWidth="4" fill="none" opacity="0.85" />
              <line x1="0" y1="80" x2="320" y2="80" stroke={colors[1]} strokeWidth="2" />
              <line x1="160" y1="-40" x2="160" y2="200" stroke={colors[1]} strokeWidth="2" />
              <circle cx="160" cy="80" r="6" fill={colors[0]} />
            </g>

            {/* Typography */}
            <text x="40" y="85" fill={colors[1]} fontSize="36" fontWeight="900" letterSpacing="-1.5">
              NEUE
            </text>
            <text x="40" y="118" fill={colors[1]} fontSize="36" fontWeight="900" letterSpacing="-1.5">
              INDUSTRIE
            </text>

            <text x="40" y="465" fill={colors[0]} fontSize="11" fontWeight="700" letterSpacing="0.2">
              EXHIBITION INTERNATIONALE
            </text>
            
            {/* Fine Technical Metadata */}
            <text x="40" y="490" fill={colors[1]} fontSize="7" fontFamily="monospace" fontWeight="600" opacity="0.6">
              BASEL SCHWEIZ • SYSTEM SCHMID
            </text>
            <text x="40" y="505" fill={colors[1]} fontSize="7" fontFamily="monospace" fontWeight="600" opacity="0.6">
              GRID: INTER-90/560/E24
            </text>
            <text x="40" y="520" fill={colors[1]} fontSize="7" fontFamily="monospace" fontWeight="600" opacity="0.6">
              REPRO. CODE: WS-1968
            </text>

            {/* Huge Year Accent */}
            <text x="360" y="105" fill={colors[1]} fontSize="76" fontWeight="900" textAnchor="end" opacity="0.05" letterSpacing="-3">
              {year}
            </text>

            {/* Corner Crosshairs */}
            <g stroke={colors[1]} strokeWidth="0.5" opacity="0.3">
              <path d="M10,20 L30,20 M20,10 L20,30" />
              <path d="M370,20 L390,20 M380,10 L380,30" />
              <path d="M10,540 L30,540 M20,530 L20,550" />
              <path d="M370,540 L390,540 M380,530 L380,550" />
            </g>
          </svg>
        );

      case 'bauhaus-geometric':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Geometry */}
            <g transform="translate(200, 260)">
              {/* Huge Blue Circle */}
              <circle cx="-30" cy="-20" r="110" fill={colors[1]} style={{ mixBlendMode: 'multiply' }} opacity="0.85" />
              
              {/* Yellow Triangle */}
              <polygon points="40,-130 -80,90 140,80" fill={colors[2]} style={{ mixBlendMode: 'multiply' }} opacity="0.9" />
              
              {/* Strong Black Line Structural elements */}
              <rect x="-140" y="-10" width="280" height="20" fill={colors[3]} />
              <rect x="-10" y="-150" width="20" height="300" fill={colors[3]} />
              
              {/* Small accent circle */}
              <circle cx="80" cy="-60" r="25" fill={colors[3]} />
              
              {/* Fine diagonal rules */}
              <line x1="-120" y1="-120" x2="120" y2="120" stroke={colors[3]} strokeWidth="1.5" />
            </g>

            {/* Typography - Bauhaus heavy style */}
            <g fill={colors[3]} fontFamily="sans-serif">
              <text x="40" y="80" fontSize="24" fontWeight="800" letterSpacing="-1">
                STAATLICHES
              </text>
              <text x="40" y="110" fontSize="38" fontWeight="900" letterSpacing="-2">
                BAUHAUS
              </text>
              
              <text x="40" y="475" fontSize="11" fontWeight="700">
                AUSTELLUNG 1923
              </text>
              <text x="40" y="492" fontSize="9" fontWeight="500" opacity="0.7">
                WEIMAR • JULI — SEPTEMBER
              </text>
            </g>

            {/* Minimal catalog badge */}
            <rect x="300" y="450" width="60" height="50" fill="none" stroke={colors[3]} strokeWidth="2" />
            <text x="330" y="480" fill={colors[3]} fontSize="16" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              1923
            </text>
          </svg>
        );

      case 'zen-minimalism':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background texture color */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Core minimal layout */}
            <g transform="translate(200, 240)">
              {/* Textured concentric hairlines */}
              <circle cx="0" cy="40" r="140" stroke={colors[2]} strokeWidth="0.5" fill="none" />
              <circle cx="0" cy="40" r="115" stroke={colors[1]} strokeWidth="0.75" fill="none" opacity="0.3" />
              <circle cx="0" cy="40" r="90" stroke={colors[1]} strokeWidth="1" fill="none" opacity="0.4" />
              <circle cx="0" cy="40" r="65" stroke={colors[1]} strokeWidth="1.25" fill="none" opacity="0.6" />
              <circle cx="0" cy="40" r="40" stroke={colors[1]} strokeWidth="1.5" fill="none" opacity="0.8" />
              
              {/* Perfectly centered stark black circle */}
              <circle cx="0" cy="40" r="12" fill={colors[1]} />
              
              {/* Extremely fine vertical timeline */}
              <line x1="0" y1="-180" x2="0" y2="240" stroke={colors[1]} strokeWidth="0.5" opacity="0.15" />
            </g>

            {/* Contemporary Elegant Typography */}
            <g fill={colors[1]} fontFamily="sans-serif">
              <text x="40" y="80" fontSize="16" fontWeight="300" letterSpacing="4">
                SILENT ECHOES
              </text>
              <text x="40" y="100" fontSize="10" fontFamily="monospace" fontWeight="400" opacity="0.5" letterSpacing="1">
                KOTOHIRA STUDY / KYOTO
              </text>
              
              {/* Zen minimalist coordinates */}
              <g transform="translate(40, 480)" fontSize="8" fontFamily="monospace" opacity="0.5">
                <text x="0" y="0">LAT. 35.0116° N</text>
                <text x="0" y="12">LONG. 135.7681° E</text>
                <text x="0" y="24">SPACE RESIDUE: 0.024%</text>
              </g>

              {/* Minimal vertical title block on the right */}
              <text x="360" y="80" fontSize="7" fontFamily="monospace" transform="rotate(90, 360, 80)" opacity="0.4" letterSpacing="1">
                RESONANCE & VACUUM • 2024
              </text>
            </g>
          </svg>
        );

      case 'op-art-moire':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Neon moire lines */}
            <defs>
              <pattern id="diagonal-stripes" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="10" stroke={colors[2]} strokeWidth="3" opacity="0.8" />
              </pattern>
              
              <mask id="radial-mask">
                <circle cx="200" cy="250" r="160" fill="white" />
              </mask>
            </defs>

            {/* Visual Illusion Grid */}
            <g transform="translate(200, 255)">
              {/* Animated concentric rays or circles in vector */}
              {Array.from({ length: 18 }).map((_, i) => (
                <circle
                  key={i}
                  cx="0"
                  cy="0"
                  r={12 + i * 11}
                  stroke={colors[1]}
                  strokeWidth={2 + (i % 2 === 0 ? 2 : 0)}
                  fill="none"
                  opacity={1 - i * 0.04}
                  strokeDasharray={i % 3 === 0 ? "5, 10" : i % 3 === 1 ? "15, 5" : "none"}
                />
              ))}
              
              {/* Shifted focus lines */}
              <rect x="-140" y="-140" width="280" height="280" stroke={colors[2]} strokeWidth="0.75" fill="none" opacity="0.25" transform="rotate(15)" />
              <rect x="-140" y="-140" width="280" height="280" stroke={colors[1]} strokeWidth="0.5" fill="none" opacity="0.15" transform="rotate(30)" />
              
              {/* Central focal point */}
              <circle cx="0" cy="0" r="6" fill={colors[2]} />
            </g>

            {/* Sharp Typography overlay */}
            <g fill={colors[2]} fontFamily="sans-serif">
              <text x="40" y="80" fontSize="22" fontWeight="800" letterSpacing="-0.5" fill={colors[1]}>
                KINETIC VECTOR
              </text>
              <text x="40" y="100" fontSize="10" fontFamily="monospace" fontWeight="400" opacity="0.7">
                THEORY OF ROTATION • DIETER SCHRIFT
              </text>
              
              <text x="40" y="485" fontSize="10" fontFamily="monospace" letterSpacing="1">
                SYSTEM RECONSTRUCTION
              </text>
              <text x="40" y="500" fontSize="8" fontFamily="monospace" opacity="0.5">
                MAX FLUX: 60Hz / MOIRE ACTIVE
              </text>
            </g>

            {/* Custom vector gauge representing active scan */}
            <g transform="translate(320, 475)" stroke={colors[1]} strokeWidth="1" fill="none">
              <path d="M 0 0 L 40 0 M 40 10 L 0 10" opacity="0.5" />
              <circle cx="15" cy="5" r="4" fill={colors[1]} />
              <text x="40" y="-5" stroke="none" fill={colors[2]} fontSize="6" fontFamily="monospace" textAnchor="end" opacity="0.6">
                CALIBRATED
              </text>
            </g>
          </svg>
        );

      case 'brutalist-block':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Heavy Brutalist Blocks */}
            <rect x="30" y="110" width="130" height="150" fill={colors[1]} />
            <rect x="170" y="110" width="200" height="40" fill={colors[2]} />
            <rect x="170" y="160" width="200" height="100" fill="#333333" />
            
            {/* Monospace Wireframe Elements */}
            <line x1="30" y1="280" x2="370" y2="280" stroke={colors[1]} strokeWidth="4" />
            <line x1="30" y1="288" x2="370" y2="288" stroke={colors[1]} strokeWidth="1" />
            
            {/* Mechanical Matrix Grid */}
            <g fill={colors[2]} opacity="0.15">
              {Array.from({ length: 6 }).map((_, r) => (
                <g key={r} transform={`translate(0, ${310 + r * 18})`}>
                  {Array.from({ length: 15 }).map((_, c) => (
                    <circle key={c} cx={50 + c * 22} cy={0} r="2" />
                  ))}
                </g>
              ))}
            </g>

            {/* Industrial crossbars */}
            <line x1="30" y1="440" x2="370" y2="440" stroke={colors[2]} strokeWidth="0.75" strokeDasharray="3,3" />

            {/* Typography */}
            <text x="30" y="80" fill={colors[2]} fontSize="32" fontFamily="sans-serif" fontWeight="900" letterSpacing="-1">
              METROPOLIS 2088
            </text>
            
            <text x="40" y="200" fill={colors[0]} fontSize="14" fontFamily="monospace" fontWeight="bold">
              SYS::CRITICAL
            </text>
            <text x="185" y="215" fill={colors[2]} fontSize="11" fontFamily="monospace" opacity="0.9">
              STATION REF: ROT-NL
            </text>
            
            {/* Massive industrial text block in bottom right */}
            <g fontStyle="italic" fontWeight="900" fill={colors[1]} fontFamily="sans-serif">
              <text x="370" y="430" fontSize="13" textAnchor="end" fill={colors[2]}>
                MONOLITHIC HOUSING BLOCK
              </text>
              <text x="135" y="145" fontSize="30" textAnchor="middle" fill={colors[0]} fontWeight="900">
                M2
              </text>
            </g>

            <text x="30" y="470" fill={colors[2]} fontSize="14" fontFamily="monospace" fontWeight="700">
              ROTTERDAM • METROPOLIS_ARCHIVES
            </text>
            <text x="30" y="488" fill={colors[2]} fontSize="9" fontFamily="monospace" opacity="0.6">
              SEC_X // DUOTONE SCREEN PRINT // RUN 05-A
            </text>
          </svg>
        );

      case 'avant-gradient':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Avant garde mesh fluid gradient */}
              <linearGradient id="fluid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors[0]} />
                <stop offset="40%" stopColor={colors[1]} />
                <stop offset="100%" stopColor={colors[2]} />
              </linearGradient>
              
              <radialGradient id="fluid-glow" cx="80%" cy="30%" r="60%">
                <stop offset="0%" stopColor={colors[2]} stopOpacity="0.8" />
                <stop offset="50%" stopColor={colors[1]} stopOpacity="0.3" />
                <stop offset="100%" stopColor={colors[0]} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Background */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Fluid mesh block */}
            <rect width="100%" height="100%" fill="url(#fluid-grad)" />
            <rect width="100%" height="100%" fill="url(#fluid-glow)" style={{ mixBlendMode: 'color-dodge' }} />

            {/* Elegant wavy thin meshes */}
            <g stroke="#ffffff" strokeWidth="0.5" opacity="0.25" fill="none">
              <path d="M -50,280 C 100,150 200,450 450,280 M -50,300 C 100,170 200,470 450,300 M -50,320 C 100,190 200,490 450,320" />
              <path d="M -50,150 C 150,300 250,50 450,150" />
            </g>

            {/* Contrast Geometric Overlay */}
            <g stroke="#ffffff" strokeWidth="1" opacity="0.4" fill="none">
              <circle cx="200" cy="280" r="90" />
              <rect x="110" y="190" width="180" height="180" />
            </g>

            {/* Serif Fine Typography */}
            <g fill="#ffffff" fontFamily="Times New Roman, Georgia, serif">
              <text x="40" y="85" fontSize="28" fontStyle="italic" fontWeight="500" letterSpacing="0.5">
                Amorphous Fluid
              </text>
              <text x="40" y="110" fontSize="10" fontFamily="sans-serif" fontWeight="600" opacity="0.8" letterSpacing="2">
                STUDY OF CHROMATIC RESISTANCE
              </text>
              
              {/* Fine notations */}
              <text x="40" y="475" fontSize="12" fontStyle="italic">
                Exposition Avant-Garde
              </text>
              <text x="40" y="492" fontSize="9" fontFamily="sans-serif" fontWeight="500" opacity="0.7">
                PARIS • GALERIE DE L'AVENIR • {year}
              </text>
            </g>

            {/* Tech tag */}
            <g transform="translate(310, 40)" fill="#ffffff" opacity="0.7" fontFamily="sans-serif" fontSize="7">
              <text x="50" y="10" textAnchor="end">FRAME: AV-9029</text>
              <line x1="10" y1="15" x2="50" y2="15" stroke="#ffffff" strokeWidth="0.5" />
            </g>
          </svg>
        );

      case 'typographic-rhythm':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[0]} />
            
            {/* Strong Red Structural Bars */}
            <rect x="40" y="180" width="15" height="240" fill={colors[1]} />
            <rect x="120" y="180" width="240" height="6" fill={colors[1]} />
            
            {/* Bold blocks of abstract type layouts */}
            <g fill={colors[2]} fontFamily="sans-serif">
              <text x="40" y="90" fontSize="32" fontWeight="900" letterSpacing="-2">
                TYPOGRAPHISCHE
              </text>
              <text x="40" y="125" fontSize="32" fontWeight="900" letterSpacing="-2">
                ELEMENTE
              </text>
              
              {/* Emil Ruder experimental letters representing architectural blocks */}
              <text x="80" y="230" fontSize="56" fontWeight="900" letterSpacing="-4">
                A B C
              </text>
              <text x="80" y="280" fontSize="56" fontWeight="900" letterSpacing="-4" fill="#666666">
                E F G
              </text> 
              <text x="80" y="330" fontSize="56" fontWeight="900" letterSpacing="-4">
                H I J
              </text>
              
              {/* Miniature notes blocks */}
              <g transform="translate(80, 360)" fontSize="7" fontWeight="500" opacity="0.8">
                <text x="0" y="0">1. DIE SCHRIFT STEHT ALS KONSTRUKTIONSELEMENT.</text>
                <text x="0" y="10">2. SPANNUNG ENTSTEHT DURCH WEISSRAUM UND PROPORTION.</text>
                <text x="0" y="20">3. DIE ORDNUNG ERZEUGT KLARHEIT UND GEWISSHEIT.</text>
              </g>

              <text x="40" y="475" fontSize="12" fontWeight="800">
                EMIL RUDER REVISITED • BASEL 1959
              </text>
              <text x="40" y="492" fontSize="9" fontWeight="605" opacity="0.6">
                RECONSTRUCTED STUDY IN GRID DYNAMICS AND ASYMMETRICAL BALANCE.
              </text>
            </g>
          </svg>
        );

      case 'deconstructed-structure':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[2]} />
            
            {/* Displaced yellow background accent block */}
            <rect x="80" y="120" width="260" height="260" fill={colors[1]} opacity="0.9" />

            {/* Deconstructed wireframes & guidelines */}
            <g stroke={colors[0]} strokeWidth="1" opacity="0.3" fill="none">
              <circle cx="210" cy="250" r="130" strokeDasharray="5, 5" />
              <line x1="30" y1="120" x2="370" y2="380" strokeWidth="0.5" />
              <line x1="30" y1="380" x2="370" y2="120" strokeWidth="0.5" />
              
              {/* Technical crop marks */}
              <path d="M 40,40 L 40,80" />
              <path d="M 40,40 L 80,40" />
              <path d="M 360,40 L 360,80" />
              <path d="M 360,40 L 320,40" />
            </g>

            {/* Off-axis raw geometry */}
            <polygon points="120,180 320,150 280,350 150,330" fill="none" stroke={colors[0]} strokeWidth="3" />

            {/* Brutalist labels & overlapping texts */}
            <g fill={colors[0]} fontFamily="monospace">
              <text x="40" y="90" fontSize="18" fontWeight="bold">
                [GRID_ERROR: DECONSTRUCT]
              </text>
              
              {/* Abstract details */}
              <text x="210" y="255" fontSize="48" fontWeight="900" textAnchor="middle" fill={colors[2]}>
                08
              </text>

              <g transform="translate(40, 460)" fontSize="9" fontWeight="bold">
                <text x="0" y="0">PROJECT: DECONSTRUCTED STRUCTURE_V1.0</text>
                <text x="0" y="12">LOCATION: RISOGRAPH PRESS ROOM 4B</text>
                <text x="0" y="24">CATALOG CODE: BG-2023 // OVERPRINT ACTIVE</text>
              </g>
            </g>
          </svg>
        );

      case 'concentric-waves':
        return (
          <svg viewBox="0 0 400 560" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="100%" height="100%" fill={colors[3]} />
            
            {/* Concentric radiating spheres */}
            <g transform="translate(200, 250)">
              <circle cx="0" cy="0" r="160" fill={colors[0]} opacity="1" />
              <circle cx="0" cy="0" r="130" fill={colors[1]} opacity="1" />
              <circle cx="0" cy="0" r="95" fill={colors[2]} opacity="1" />
              <circle cx="0" cy="0" r="55" fill={colors[3]} opacity="1" />
              
              {/* Inner floating center accent */}
              <circle cx="0" cy="-10" r="25" fill={colors[0]} opacity="0.9" />
              <circle cx="0" cy="-10" r="12" fill={colors[2]} opacity="1" />
            </g>

            {/* Vintage style geometric typography */}
            <g fill={colors[0]} fontFamily="sans-serif">
              <text x="40" y="75" fontSize="22" fontWeight="900" letterSpacing="2">
                CHROMATIC HARMONY
              </text>
              <text x="40" y="95" fontSize="9" fontFamily="monospace" fill={colors[2]} fontWeight="bold" letterSpacing="1">
                KINETIC RESONANCE SYSTEM • VERNER SEKTOR
              </text>
              
              {/* Retro metadata list */}
              <g transform="translate(40, 480)" fontSize="8" fontFamily="monospace" fill="#888888" fontWeight="bold">
                <text x="0" y="0" fill={colors[2]}>MODEL: CONCENTRIC RADIUS 1971</text>
                <text x="0" y="12" fill={colors[1]}>SPECTRUM: THERMAL RED/ORANGE/YELLOW</text>
                <text x="0" y="24" fill={colors[0]}>ACOUSTIC IMPEDANCE: OPTIMIZED</text>
              </g>
            </g>
          </svg>
        );

      default:
        return (
          <div className="w-full h-full bg-[#1e1e1e] flex flex-col items-center justify-center p-8 text-center text-white">
            <span className="text-sm font-mono text-gray-400 capitalize mb-2">{category}</span>
            <div className="text-xl font-bold font-sans tracking-tight mb-4">{title}</div>
            <span className="text-xs font-mono text-gray-500">{year} • {artist}</span>
          </div>
        );
    }
  };

  return (
    <div
      id={`proc-poster-${poster.id}`}
      className={`w-full aspect-[1/1.4] selection:bg-none overflow-hidden rounded shadow-sm flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors duration-500 ${className}`}
    >
      {renderProceduralContent()}
    </div>
  );
};

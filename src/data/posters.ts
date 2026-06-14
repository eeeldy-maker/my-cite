import { Poster } from '../types';

export const POSTERS_DATA: Poster[] = [
  {
    id: "p1",
    title: "NEUE INDUSTRIE",
    year: 1968,
    category: "Swiss Modernism",
    artist: "Max Schmid",
    medium: "Screenprint",
    dimensions: "90.5 x 128 cm",
    location: "Zürich, Switzerland",
    colors: ["#FF2A00", "#000000", "#FFFFFF"],
    proceduralId: "swiss-grids",
    description: "An exemplary artifact of the International Typographic Style (Swiss Style). This design explores the tension between rigorous grid systems and explosive asymmetrical typography. Created originally for the industrial exhibition in Basel, it champions sans-serif typography, asymmetric layouts, and mathematical precision."
  },
  {
    id: "p2",
    title: "FORM & STIFTUNG",
    year: 1923,
    category: "Bauhaus",
    artist: "Herbert Bayer",
    medium: "Lithograph",
    dimensions: "84.1 x 118.9 cm",
    location: "Weimar, Germany",
    colors: ["#FFFFFF", "#002BFF", "#FFE600", "#000000"],
    proceduralId: "bauhaus-geometric",
    description: "Inspired by the architectural theories of Walter Gropius and Wassily Kandinsky's color-form associations. The composition investigates the relationship between the primary yellow triangle, primary blue circle, and solid black line rules. Functional utility is fused with pure elemental abstraction."
  },
  {
    id: "p3",
    title: "SILENT ECHOES",
    year: 2024,
    category: "Minimalism",
    artist: "Hana Takahashi",
    medium: "Digital Vector",
    dimensions: "100 x 140 cm",
    location: "Kyoto, Japan",
    colors: ["#F9F6F0", "#1C1C1C", "#9A9A9A"],
    proceduralId: "zen-minimalism",
    description: "A contemporary study on negative space ('Ma') and natural resonance. Built as a sequence of repeating hairline arcs, the artwork suggests sound propagation through pristine, silent vacuums. The ivory canvas acts as a physical breathing space in modern noise-heavy environments."
  },
  {
    id: "p4",
    title: "KINETIC VECTOR",
    year: 1974,
    category: "Op Art",
    artist: "Dieter Rams (Inspired)",
    medium: "Serigraph",
    dimensions: "84 x 84 cm",
    location: "Frankfurt, Germany",
    colors: ["#0C0D0E", "#00FFA3", "#FFFFFF"],
    proceduralId: "op-art-moire",
    description: "Exploring optical interference pattern dynamics through high-contrast grid rotation. The visual center shifts actively as the viewer scrolls, invoking physical depth on a flat screen. It highlights the modularity and functional rhythm that characterized mid-century German graphic systems."
  },
  {
    id: "p5",
    title: "METROPOLIS 2088",
    year: 2026,
    category: "Brutalisme",
    artist: "Elena Vostro",
    medium: "Duo-tone Screen",
    dimensions: "120 x 160 cm",
    location: "Rotterdam, Netherlands",
    colors: ["#1A1A1A", "#FF5F1F", "#CCCCCC"],
    proceduralId: "brutalist-block",
    description: "A tribute to bold, raw architecture and monolithic typography. This poster showcases heavy structural layout blocks intersected by modular mechanical matrices. It celebrates concrete textures, high-visibility hazard neon orange accents, and unapologetic physical scale."
  },
  {
    id: "p6",
    title: "AMORPHOUS FLUID",
    year: 2025,
    category: "Avant-Garde",
    artist: "Lucian Moreau",
    medium: "Experimental Offset",
    dimensions: "91 x 130 cm",
    location: "Paris, France",
    colors: ["#0A051A", "#8B00FF", "#00FFFF"],
    proceduralId: "avant-gradient",
    description: "A modern foray into liquid simulation vectors and continuous chromatics. Defying rigid grids, the organic purple-and-cyan gradients act as a fluid backdrop for high-contrast micro-serif notations. It maps out the intersection of digital processing and classic French art nouveau typography."
  },
  {
    id: "p7",
    title: "TYPOGRAPHISCHE ELEMENTE",
    year: 1959,
    category: "Swiss Modernism",
    artist: "Emil Ruder (Inspired)",
    medium: "Letterpress Study",
    dimensions: "85 x 120 cm",
    location: "Basel, Switzerland",
    colors: ["#FFFFFF", "#D62828", "#111111"],
    proceduralId: "typographic-rhythm",
    description: "A rigorous typographic composition dissecting the rhythm, weight, and spacing of classical Grotesk characters. Focused heavily on letter spacing, rhythm alignment, and contrast. Red bar elements break up the black blocks of text, creating a structural yet dynamic sense of balance."
  },
  {
    id: "p8",
    title: "THE DECONSTRUCTED GRID",
    year: 2023,
    category: "Brutalisme",
    artist: "Zayn Malikoff",
    medium: "Collage & Riso",
    dimensions: "70 x 100 cm",
    location: "Chicago, USA",
    colors: ["#000000", "#FFE600", "#FFFFFF"],
    proceduralId: "deconstructed-structure",
    description: "A post-digital commentary on broken workflows and corrupted design grids. Utilizing fragmented wireframes, textured layers, and overlapping structural guidelines, this Risograph design visualizes the noise, glitches, and human errors behind perfectly programmed digital canvases."
  },
  {
    id: "p9",
    title: "CHROMATIC HARMONY",
    year: 1971,
    category: "Minimalism",
    artist: "Verner Panton (Inspired)",
    medium: "Silkscreen on Foil",
    dimensions: "90 x 90 cm",
    location: "Copenhagen, Denmark",
    colors: ["#FF0055", "#FF7700", "#FFE600", "#111111"],
    proceduralId: "concentric-waves",
    description: "Concentric chromatic contours radiating outward to generate physical weight and sensory warmth. Developed as an acoustic absorption graphic, the poster experiments with the emotional frequencies of pure, unblended warm spectrums overlaying an intense black core."
  },
  {
    id: "p10",
    title: "RHYTHMUS UND RAUM",
    year: 1989,
    category: "Swiss Modernism",
    artist: "Odermatt & Tissi (Inspired)",
    medium: "Offset Lithography",
    dimensions: "90.5 x 128 cm",
    location: "Zürich, Switzerland",
    colors: ["#111111", "#00FFA3", "#FFFFFF"],
    proceduralId: "typographic-rhythm",
    description: "A playful, post-modern departure from classic Swiss Modernism. This layout experiments with structural alignment breakages and high-visibility neon colors, pushing typographic forms into structural blocks that exist in three-dimensional space while remaining geometrically bound."
  }
];

export const CATEGORIES = [
  "All",
  "Swiss Modernism",
  "Bauhaus",
  "Minimalism",
  "Op Art",
  "Brutalisme",
  "Avant-Garde"
];

export const EXHIBITION_STATEMENT = `
The Poster Archive is a digital museum dedicated to preserving and exploring the boundaries of modernist graphic communication. From the cold, systematic alignment of Basel typographic grids to the raw, visceral compositions of post-industrial Brutalism, the archive tracks how form, typography, and mathematical space convey ideas across eras.

Curated with a focus on pristine layout, minimalist presentation, and micro-interactions, the application acts as a digital exhibition frame. Designed with Swiss-style margins and an intense attention to negative space, each poster can be viewed in extreme magnification, showcasing its underlying construction grid, color values, and curatorial background.
`;

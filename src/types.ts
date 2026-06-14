export interface Poster {
  id: string;
  title: string;
  year: number;
  category: string;
  description: string;
  image?: string; // Opt-in local image URL (e.g., '/posters/poster1.png')
  artist: string;
  medium: string;
  dimensions: string;
  location: string;
  colors: string[]; // Color values for the procedural design or accent colors
  proceduralId: string; // Identifier for the procedural SVG template
}

export type ViewLayout = 'grid' | 'cards' | 'list';

export interface FilterState {
  search: string;
  category: string;
  sortBy: 'year-desc' | 'year-asc' | 'title-asc' | 'title-desc';
}

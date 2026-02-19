
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown string
  date: string;
  tags: string[];
  seriesId?: string; // To link posts in a sequence
  seriesOrder?: number;
  coverImage: string;
  mediumUrl: string; // Direct link to Medium article
}

export interface VideoEntry {
  id: string;
  title: string;
  youtubeId: string;
  description: string; // Markdown string
  publishedAt: string;
  tags: string[];
  thumbnail: string;
}

export type Category = 'All' | string;

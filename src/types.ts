export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  embedUrl: string;
  category: string;
}

export type PanicMode = 'none' | 'classroom' | 'wikipedia' | 'custom';

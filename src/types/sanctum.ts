export type StoryMood =
  | 'tenang'    // 静 (Shizuka - Serene)
  | 'rindu'     // 懐 (Natsukashii - Nostalgic)
  | 'harapan'   // 望 (Nozomi - Hopeful)
  | 'melankolis'// 哀 (Aware - Bittersweet)
  | 'syukur';   // 謝 (Kansha - Grateful)

export type JapaneseSeason = 'Haru (春)' | 'Natsu (夏)' | 'Aki (秋)' | 'Fuyu (冬)';

export interface Coordinates {
  lat: number; // -90 to 90
  lng: number; // -180 to 180
}

export interface WorldRegion {
  id: string;
  name: string;
  japaneseName: string;
  romaji: string;
  subtitle: string;
  description: string;
  climate: string;
  accentColor: string;
  landTint: string;
  center: Coordinates;
  /** Major landmarks/sub-districts within this region */
  landmarks: {
    name: string;
    japanese: string;
    lat: number;
    lng: number;
  }[];
}

export interface StoryEntry {
  id: string;
  title: string;
  author: string;
  authorSeal: string; // 1-2 kanji/characters for the red hanko stamp
  content: string;
  excerpt: string;
  coordinates: Coordinates;
  regionId: string;
  regionName: string;
  subLocation: string;
  mood: StoryMood;
  season: JapaneseSeason;
  createdAt: string; // ISO date
  ageOrChapter?: string; // e.g. "Tahun ke-24", "Musim Gugur"
  blessings: number; // "Tomoshibi" / lantern light count
}

import { Coordinates, StoryMood, WorldRegion } from '../types/sanctum';

export const MOOD_META: Record<
  StoryMood,
  { label: string; kanji: string; romaji: string; color: string }
> = {
  tenang: {
    label: 'Tenang',
    kanji: '静',
    romaji: 'Shizuka',
    color: '#4A6B5D',
  },
  rindu: {
    label: 'Rindu',
    kanji: '懐',
    romaji: 'Natsukashii',
    color: '#8C6239',
  },
  harapan: {
    label: 'Harapan',
    kanji: '望',
    romaji: 'Nozomi',
    color: '#C84B31',
  },
  melankolis: {
    label: 'Sendu',
    kanji: '哀',
    romaji: 'Aware',
    color: '#4E5D78',
  },
  syukur: {
    label: 'Syukur',
    kanji: '謝',
    romaji: 'Kansha',
    color: '#A3483A',
  },
};

export const WORLD_REGIONS: WorldRegion[] = [
  {
    id: 'kuroshio',
    name: 'Kepulauan Kuroshio',
    japaneseName: '黒潮諸島',
    romaji: 'Kuroshio Shoto',
    subtitle: 'Pelabuhan Lentera & Kuil Pasang Surut',
    description:
      'Gugusan pulau vulkanik di timur jauh yang diselimuti kabut laut hangat. Tempat para pelancong menuliskan janji di atas kayu cedar sebelum berlayar.',
    climate: 'Maritim Hangat & Berkabut',
    accentColor: '#C84B31',
    landTint: '#D7CEB8',
    center: { lat: 28, lng: 134 },
    landmarks: [
      { name: 'Pelabuhan Akatsuki', japanese: '暁港', lat: 33, lng: 138 },
      { name: 'Kuil Tebing Suisen', japanese: '水仙社', lat: 22, lng: 126 },
      { name: 'Mercusuar Kiri', japanese: '霧灯台', lat: 38, lng: 146 },
    ],
  },
  {
    id: 'kirimine',
    name: 'Dataran Tinggi Kirimine',
    japaneseName: '霧峰高原',
    romaji: 'Kirimine Kogen',
    subtitle: 'Puncak Cedar & Lembah Kabut Abadi',
    description:
      'Pegunungan tua dengan jembatan batu berlumut dan biara sunyi. Setiap suara langkah di sini terasa seperti gema masa lalu.',
    climate: 'Sejuk Pegunungan',
    accentColor: '#4A6B5D',
    landTint: '#CBD1BF',
    center: { lat: 44, lng: 20 },
    landmarks: [
      { name: 'Biara Hakuun', japanese: '白雲寺', lat: 48, lng: 14 },
      { name: 'Jembatan Renge', japanese: '蓮華橋', lat: 39, lng: 28 },
      { name: 'Puncak Kaze', japanese: '風岳', lat: 52, lng: 35 },
    ],
  },
  {
    id: 'midori',
    name: 'Lembah Zamrud Midori',
    japaneseName: '翠盆地',
    romaji: 'Midori Bonchi',
    subtitle: 'Delta Sungai, Hutan Bambu & Pasar Apung',
    description:
      'Lembah subur yang dibelah sungai-sungai jernih. Penduduknya terbiasa menghanyutkan lentera kertas berisi doa dan kisah harian.',
    climate: 'Tropis Lembap & Hijau',
    accentColor: '#3E6B48',
    landTint: '#C8D3BA',
    center: { lat: 2, lng: 86 },
    landmarks: [
      { name: 'Hutan Bambu Sasa', japanese: '笹林', lat: 8, lng: 92 },
      { name: 'Delta Hotaru', japanese: '蛍川', lat: -4, lng: 80 },
      { name: 'Taman Teratai', japanese: '蓮池', lat: 14, lng: 76 },
    ],
  },
  {
    id: 'shirasabaku',
    name: 'Gurun Pasir Putih Shirahama',
    japaneseName: '白砂漠',
    romaji: 'Shirasabaku',
    subtitle: 'Bukit Pasir Pucat & Oasis Bintang',
    description:
      'Hamparan pasir mineral seputih garam yang memantulkan cahaya bulan. Para pengembara singgah di oasis untuk bertukar kisah hidup.',
    climate: 'Kering & Langit Bening',
    accentColor: '#A67541',
    landTint: '#E3D5B8',
    center: { lat: 12, lng: 18 },
    landmarks: [
      { name: 'Oasis Tsukimi', japanese: '月見泉', lat: 16, lng: 22 },
      { name: 'Gerbang Angin', japanese: '風門', lat: 6, lng: 8 },
      { name: 'Menara Garam', japanese: '塩塔', lat: 20, lng: 32 },
    ],
  },
  {
    id: 'shiten',
    name: 'Pesisir Titik Balik Shiten',
    japaneseName: '至点海岸',
    romaji: 'Shiten Kaigan',
    subtitle: 'Kota Tebing Barat & Perpustakaan Tenggelam',
    description:
      'Garis pantai panjang menghadap samudra barat tempat matahari terbenam paling lambat. Tempat orang-orang merenungi pergantian babak hidup.',
    climate: 'Angin Pesisir & Senja Panjang',
    accentColor: '#5B6C8F',
    landTint: '#D2CFC6',
    center: { lat: 14, lng: -88 },
    landmarks: [
      { name: 'Perpustakaan Umi', japanese: '海図書館', lat: 22, lng: -94 },
      { name: 'Tanjung Yuugure', japanese: '夕暮岬', lat: 4, lng: -82 },
      { name: 'Kota Kertas', japanese: '紙町', lat: -12, lng: -72 },
    ],
  },
  {
    id: 'hyokan',
    name: 'Mahkota Es Hyokan',
    japaneseName: '氷冠',
    romaji: 'Hyokan',
    subtitle: 'Tundra Aurora & Observatorium Sunyi',
    description:
      'Wilayah paling utara di mana waktu terasa melambat. Di bawah tirai cahaya aurora, catatan-catatan paling jujur sering kali dituliskan.',
    climate: 'Kutub Sunyi & Aurora',
    accentColor: '#5E7C8A',
    landTint: '#DCE2E5',
    center: { lat: 68, lng: -35 },
    landmarks: [
      { name: 'Observatorium Hokuto', japanese: '北斗台', lat: 72, lng: -42 },
      { name: 'Fjord Kori', japanese: '氷峡', lat: 64, lng: -18 },
    ],
  },
  {
    id: 'shinen',
    name: 'Atol Samudra Shinen',
    japaneseName: '深淵環礁',
    romaji: 'Shinen Kansho',
    subtitle: 'Laguna Bioluminesensi di Selatan',
    description:
      'Cincin karang terpencil di belahan selatan. Air lautnya berpendar biru redup saat malam, seakan menyimpan ingatan dunia.',
    climate: 'Samudra Selatan Tenang',
    accentColor: '#3E6E75',
    landTint: '#CFD9D5',
    center: { lat: -36, lng: 142 },
    landmarks: [
      { name: 'Laguna Hoshi', japanese: '星礁', lat: -34, lng: 146 },
      { name: 'Dermaga Sunyi', japanese: '静桟橋', lat: -42, lng: 128 },
    ],
  },
];

export const OCEAN_REGION: WorldRegion = {
  id: 'osumikai',
  name: 'Samudra Tinta Osumi',
  japaneseName: '大墨海',
  romaji: 'Osumi-kai',
  subtitle: 'Perairan Terbuka Antara Benua',
  description:
    'Hamparan samudra luas tempat kapal-kapal pembawa cerita berlayar di antara wilayah-wilayah Sanctum.',
  climate: 'Arus Laut Dalam',
  accentColor: '#4A5D6E',
  landTint: '#E5DEC9',
  center: { lat: 0, lng: 0 },
  landmarks: [],
};

export function formatCoordinates(coords: Coordinates): string {
  const latDir = coords.lat >= 0 ? 'N' : 'S';
  const lngDir = coords.lng >= 0 ? 'E' : 'W';
  return `${Math.abs(coords.lat).toFixed(2)}°${latDir} · ${Math.abs(coords.lng).toFixed(2)}°${lngDir}`;
}

export function getSectorCode(coords: Coordinates): string {
  const row = Math.floor((90 - coords.lat) / 30);
  const col = Math.floor((coords.lng + 180) / 30);
  const kanjiRows = ['壱', '弐', '参', '四', '五', '六'];
  const rLabel = kanjiRows[Math.max(0, Math.min(5, row))];
  const cLabel = String(Math.max(1, Math.min(12, col + 1))).padStart(2, '0');
  return `区画 ${rLabel}-${cLabel}`;
}

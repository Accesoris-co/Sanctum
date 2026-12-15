import React, { useState } from 'react';
import { X, MapPin, Feather } from 'lucide-react';
import { formatCoordinates, getSectorCode, MOOD_META } from '../data/worldRegions';
import { Coordinates, JapaneseSeason, StoryEntry, StoryMood } from '../types/sanctum';
import { identifyLocation } from '../utils/worldMapGenerator';

interface StoryComposerModalProps {
  coordinates: Coordinates;
  onCancel: () => void;
  onSubmit: (story: StoryEntry) => void;
}

const HANKO_OPTIONS = ['心', '風', '月', '花', '海', '星', '夢', '旅', '光', '森'];
const SEASONS: JapaneseSeason[] = ['Haru (春)', 'Natsu (夏)', 'Aki (秋)', 'Fuyu (冬)'];

export const StoryComposerModal: React.FC<StoryComposerModalProps> = ({
  coordinates,
  onCancel,
  onSubmit,
}) => {
  const locationInfo = identifyLocation(coordinates);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [authorSeal, setAuthorSeal] = useState('心');
  const [ageOrChapter, setAgeOrChapter] = useState('');
  const [mood, setMood] = useState<StoryMood>('tenang');
  const [season, setSeason] = useState<JapaneseSeason>('Haru (春)');
  const [content, setContent] = useState('');
  const [customSubLocation, setCustomSubLocation] = useState(locationInfo.subLocation);

  const canSubmit = title.trim().length > 2 && author.trim().length > 1 && content.trim().length > 10;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const cleanContent = content.trim();
    const excerpt =
      cleanContent.length > 125 ? `${cleanContent.slice(0, 122)}...` : cleanContent;

    const newStory: StoryEntry = {
      id: `sanctum-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      authorSeal,
      content: cleanContent,
      excerpt,
      coordinates,
      regionId: locationInfo.region.id,
      regionName: locationInfo.region.name,
      subLocation: customSubLocation.trim() || locationInfo.subLocation,
      mood,
      season,
      createdAt: new Date().toISOString(),
      ageOrChapter: ageOrChapter.trim() || undefined,
      blessings: 1,
    };

    onSubmit(newStory);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#14161B]/65 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="washi-panel w-full max-w-xl rounded-lg overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#C84B31] via-[#B68D40] to-[#4A6B5D]" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#342C24]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Feather className="w-4 h-4 text-[#C84B31]" />
            <div>
              <h2 className="font-mincho text-lg font-semibold text-[#231F1B]">
                Catat Kisah di Sanctum
              </h2>
              <p className="text-[11px] text-[#786E62]">
                聖域に記す · Mengabadikan jejak kehidupan pada koordinat dunia
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Detected World Coordinate Banner */}
        <div className="px-6 py-3 bg-[#E8DFCE]/70 border-b border-[#342C24]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C84B31]" />
            <div>
              <span className="font-semibold text-[#231F1B]">
                {locationInfo.region.name}
              </span>
              <span className="text-[#786E62] ml-1.5 font-mincho">
                ({locationInfo.region.japaneseName})
              </span>
            </div>
          </div>
          <div className="font-mono-coord text-[11px] text-[#4A433B] bg-[#F8F3E8] px-2.5 py-1 rounded border border-[#342C24]/15">
            {formatCoordinates(coordinates)} · {getSectorCode(coordinates)}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4 overflow-y-auto text-sm">
          <div>
            <label className="block text-xs font-medium text-[#4A433B] mb-1">
              Judul Catatan / Kisah *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              placeholder="Contoh: Pagi Pertama Setelah Hujan Reda..."
              className="w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] font-mincho text-base"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#4A433B] mb-1">
                Nama Penulis / Pejalan *
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                maxLength={60}
                placeholder="Nama atau nama pena"
                className="w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A433B] mb-1">
                Babak Hidup (Opsional)
              </label>
              <input
                type="text"
                value={ageOrChapter}
                onChange={(e) => setAgeOrChapter(e.target.value)}
                maxLength={60}
                placeholder="Mis. Tahun ke-27 · Perjalanan"
                className="w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#4A433B] mb-1">
              Nama Lokasi Spesifik di Wilayah Ini
            </label>
            <input
              type="text"
              value={customSubLocation}
              onChange={(e) => setCustomSubLocation(e.target.value)}
              maxLength={100}
              className="w-full px-3 py-2 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] text-xs"
            />
          </div>

          {/* Mood & Season */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#4A433B] mb-1.5">
                Nuansa Perasaan (情)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(MOOD_META) as StoryMood[]).map((mKey) => {
                  const m = MOOD_META[mKey];
                  const active = mood === mKey;
                  return (
                    <button
                      key={mKey}
                      type="button"
                      onClick={() => setMood(mKey)}
                      className={`px-2.5 py-1 rounded text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'text-white border-transparent'
                          : 'bg-[#FAF6EE] text-[#4A433B] border-[#342C24]/15 hover:border-[#342C24]/40'
                      }`}
                      style={active ? { backgroundColor: m.color } : undefined}
                    >
                      {m.kanji} {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4A433B] mb-1.5">
                Musim Kisah (季節)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SEASONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeason(s)}
                    className={`px-2.5 py-1 rounded text-xs border transition-colors cursor-pointer ${
                      season === s
                        ? 'bg-[#231F1B] text-[#F3EDE0] border-[#231F1B]'
                        : 'bg-[#FAF6EE] text-[#4A433B] border-[#342C24]/15 hover:border-[#342C24]/40'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Hanko Stamp */}
          <div>
            <label className="block text-xs font-medium text-[#4A433B] mb-1.5">
              Pilih Cap Hanko Pribadi (印鑑)
            </label>
            <div className="flex flex-wrap gap-2">
              {HANKO_OPTIONS.map((kanji) => (
                <button
                  key={kanji}
                  type="button"
                  onClick={() => setAuthorSeal(kanji)}
                  className={`w-9 h-9 rounded flex items-center justify-center font-mincho text-base border transition-all cursor-pointer ${
                    authorSeal === kanji
                      ? 'border-2 border-[#C84B31] text-[#C84B31] bg-[#C84B31]/10 font-bold scale-105'
                      : 'border-[#342C24]/20 text-[#4A433B] bg-[#FAF6EE] hover:border-[#C84B31]/50'
                  }`}
                >
                  {kanji}
                </button>
              ))}
            </div>
          </div>

          {/* Story Content */}
          <div>
            <label className="block text-xs font-medium text-[#4A433B] mb-1">
              Isi Cerita Kehidupan *
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={5000}
              placeholder="Tuliskan kenangan, pelajaran hidup, atau surat yang ingin Anda titipkan di titik dunia ini..."
              className="w-full px-3 py-2.5 rounded bg-[#FAF6EE] border border-[#342C24]/20 focus:outline-none focus:border-[#C84B31] font-mincho text-[15px] leading-relaxed resize-y"
              required
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#342C24]/15 bg-[#E8DFCE]/50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded text-xs font-medium text-[#4A433B] hover:bg-[#231F1B]/10 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="px-5 py-2 rounded text-xs font-medium bg-[#C84B31] text-[#FAF6EE] hover:bg-[#A53720] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-sm"
          >
            Sematkan ke Dunia Sanctum
          </button>
        </div>
      </form>
    </div>
  );
};

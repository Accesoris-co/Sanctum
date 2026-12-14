import React from 'react';
import { X, Compass, Flame, Calendar, MapPin } from 'lucide-react';
import { formatCoordinates, getSectorCode, MOOD_META } from '../data/worldRegions';
import { StoryEntry } from '../types/sanctum';

interface StoryReaderModalProps {
  story: StoryEntry;
  hasBlessed: boolean;
  onBless: (id: string) => void;
  onClose: () => void;
  onFocusLocation: () => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  hasBlessed,
  onBless,
  onClose,
  onFocusLocation,
}) => {
  const mood = MOOD_META[story.mood];
  const formattedDate = new Date(story.createdAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <aside
      className="washi-panel fixed inset-x-3 bottom-16 max-h-[72vh] sm:inset-x-auto sm:right-4 sm:top-20 sm:bottom-20 sm:max-h-none sm:w-[430px] rounded-xl sm:rounded-lg z-30 flex flex-col overflow-hidden"
      style={{ borderColor: 'rgba(52, 44, 36, 0.22)' }}
    >
      {/* Top decorative vermilion ink line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#C84B31] via-[#B68D40] to-[#4A6B5D]" />

      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-[#342C24]/15 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#786E62] mb-1.5">
            <span
              className="px-2 py-0.5 rounded-sm text-[11px] font-medium tracking-wide border"
              style={{
                color: mood.color,
                borderColor: `${mood.color}40`,
                backgroundColor: `${mood.color}12`,
              }}
            >
              {mood.kanji} · {mood.label}
            </span>
            <span>·</span>
            <span>{story.season}</span>
          </div>
          <h2 className="font-mincho text-xl font-semibold text-[#231F1B] leading-snug">
            {story.title}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] transition-colors shrink-0 cursor-pointer"
          aria-label="Tutup cerita"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Location & Coordinate Strip */}
      <div className="px-6 py-3 bg-[#E8DFCE]/55 border-b border-[#342C24]/10 flex items-center justify-between gap-2 text-xs">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 font-medium text-[#231F1B] truncate">
            <MapPin className="w-3.5 h-3.5 text-[#C84B31] shrink-0" />
            <span className="truncate">{story.regionName}</span>
          </div>
          <div className="text-[#6C6358] pl-5 truncate">{story.subLocation}</div>
        </div>
        <button
          onClick={onFocusLocation}
          className="shrink-0 text-right group cursor-pointer px-2 py-1 rounded hover:bg-[#231F1B]/5 transition-colors"
          title="Pusatkan kamera ke koordinat ini"
        >
          <div className="font-mono-coord text-[11px] text-[#231F1B] flex items-center justify-end gap-1">
            <Compass className="w-3 h-3 text-[#C84B31] group-hover:rotate-45 transition-transform" />
            {formatCoordinates(story.coordinates)}
          </div>
          <div className="font-mincho text-[10px] text-[#786E62]">
            {getSectorCode(story.coordinates)}
          </div>
        </button>
      </div>

      {/* Scrollable Story Body */}
      <div className="flex-1 overflow-y-auto px-6 py-5 relative">
        {/* Subtle vertical Japanese watermark */}
        <div className="vertical-jp absolute right-4 top-5 text-[11px] tracking-[0.35em] text-[#231F1B]/15 font-mincho select-none pointer-events-none">
          聖域の記憶
        </div>

        <div className="space-y-4 pr-5 font-mincho text-[15px] leading-[1.9] text-[#2B2520] whitespace-pre-line">
          {story.content}
        </div>
      </div>

      {/* Author & Hanko Seal Footer */}
      <div className="px-6 py-4 border-t border-[#342C24]/15 bg-[#F4EDE0]/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="hanko-seal w-10 h-10 text-lg shrink-0"
            title={`Cap Hanko: ${story.author}`}
          >
            {story.authorSeal}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#231F1B] truncate">
              {story.author}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#786E62]">
              <Calendar className="w-3 h-3" />
              <span>{formattedDate}</span>
              {story.ageOrChapter && (
                <>
                  <span>·</span>
                  <span className="truncate">{story.ageOrChapter}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={() => onBless(story.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all cursor-pointer border ${
            hasBlessed
              ? 'bg-[#C84B31] text-[#FAF6EE] border-[#C84B31]'
              : 'bg-transparent text-[#C84B31] border-[#C84B31]/40 hover:bg-[#C84B31]/10'
          }`}
          title="Nyalakan lentera penghormatan untuk kisah ini"
        >
          <Flame className="w-3.5 h-3.5" />
          <span>{story.blessings}</span>
          <span className="hidden sm:inline">灯</span>
        </button>
      </div>
    </aside>
  );
};

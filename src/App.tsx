import { useEffect, useMemo, useState } from 'react';
import { Feather, Compass, Pause, Play, MapPin, Sparkles } from 'lucide-react';
import { ArchiveSidebar } from './components/ArchiveSidebar';
import { SanctumGlobe } from './components/SanctumGlobe';
import { StoryComposerModal } from './components/StoryComposerModal';
import { StoryReaderModal } from './components/StoryReaderModal';
import { SEED_STORIES } from './data/seedStories';
import { formatCoordinates, getSectorCode, MOOD_META } from './data/worldRegions';
import { Coordinates, StoryEntry, StoryMood } from './types/sanctum';
import { identifyLocation } from './utils/worldMapGenerator';

const STORAGE_KEY = 'sanctum_world_stories_v1';
const BLESSED_KEY = 'sanctum_blessed_ids_v1';

function isValidStoryEntry(item: unknown): item is StoryEntry {
  if (!item || typeof item !== 'object') return false;
  const s = item as Record<string, unknown>;
  const coords = s.coordinates as Record<string, unknown> | undefined;
  return (
    typeof s.id === 'string' &&
    typeof s.title === 'string' &&
    typeof s.author === 'string' &&
    typeof s.authorSeal === 'string' &&
    typeof s.content === 'string' &&
    typeof s.excerpt === 'string' &&
    typeof s.regionId === 'string' &&
    typeof s.regionName === 'string' &&
    typeof s.subLocation === 'string' &&
    typeof s.mood === 'string' &&
    Object.prototype.hasOwnProperty.call(MOOD_META, s.mood as StoryMood) &&
    typeof s.season === 'string' &&
    typeof s.createdAt === 'string' &&
    typeof s.blessings === 'number' &&
    Number.isFinite(s.blessings) &&
    !!coords &&
    typeof coords.lat === 'number' &&
    typeof coords.lng === 'number' &&
    coords.lat >= -90 &&
    coords.lat <= 90 &&
    coords.lng >= -180 &&
    coords.lng <= 180
  );
}

export default function App() {
  const [stories, setStories] = useState<StoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(isValidStoryEntry);
          if (valid.length > 0) return valid;
        }
      }
    } catch {
      // Fallback to seed stories
    }
    return SEED_STORIES;
  });

  const [blessedIds, setBlessedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BLESSED_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // Fallback to empty
    }
    return [];
  });

  const [selectedStory, setSelectedStory] = useState<StoryEntry | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [isPinningMode, setIsPinningMode] = useState(false);
  const [draftCoordinates, setDraftCoordinates] = useState<Coordinates | null>(null);
  const [hoveredCoordinates, setHoveredCoordinates] = useState<Coordinates | null>(null);
  const [focusCoordinates, setFocusCoordinates] = useState<Coordinates | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors
    }
  }, [stories]);

  useEffect(() => {
    try {
      localStorage.setItem(BLESSED_KEY, JSON.stringify(blessedIds));
    } catch {
      // Ignore
    }
  }, [blessedIds]);

  const hoveredInfo = useMemo(() => {
    if (!hoveredCoordinates) return null;
    return identifyLocation(hoveredCoordinates);
  }, [hoveredCoordinates]);

  const handleSelectStory = (story: StoryEntry) => {
    setIsPinningMode(false);
    setSelectedStory(story);
    setFocusCoordinates({ ...story.coordinates });
    setAutoRotate(false);
    if (window.innerWidth < 640) {
      setIsSidebarOpen(false);
    }
  };

  const handleFocusRegion = (coords: Coordinates) => {
    setFocusCoordinates({ ...coords });
    setAutoRotate(false);
  };

  const handlePickCoordinates = (coords: Coordinates) => {
    setDraftCoordinates(coords);
    setIsPinningMode(false);
    setAutoRotate(false);
  };

  const handleSubmitStory = (newStory: StoryEntry) => {
    setStories((prev) => [newStory, ...prev]);
    setDraftCoordinates(null);
    setSelectedStory(newStory);
    setFocusCoordinates({ ...newStory.coordinates });
  };

  const handleBlessStory = (id: string) => {
    const already = blessedIds.includes(id);
    setBlessedIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setStories((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, blessings: Math.max(0, s.blessings + (already ? -1 : 1)) }
          : s
      )
    );
    setSelectedStory((prev) =>
      prev && prev.id === id
        ? { ...prev, blessings: Math.max(0, prev.blessings + (already ? -1 : 1)) }
        : prev
    );
  };

  const togglePinningMode = () => {
    const next = !isPinningMode;
    setIsPinningMode(next);
    if (next) {
      setSelectedStory(null);
      setAutoRotate(false);
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#14161B]">
      {/* 3D Interactive Sanctum World */}
      <SanctumGlobe
        stories={stories}
        selectedStoryId={selectedStory?.id ?? null}
        draftCoordinates={draftCoordinates}
        isPinningMode={isPinningMode}
        focusCoordinates={focusCoordinates}
        autoRotate={autoRotate && !selectedStory && !isPinningMode && !draftCoordinates}
        onSelectStory={handleSelectStory}
        onHoverCoordinates={setHoveredCoordinates}
        onPickCoordinates={handlePickCoordinates}
      />

      {/* Top Japanese Washi Header */}
      <header className="fixed safe-top left-3 right-3 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2 sm:gap-3 pointer-events-none">
        <div className="washi-panel px-4 py-2.5 rounded-lg flex items-center gap-3 pointer-events-auto">
          <div className="hanko-seal w-9 h-9 text-sm">聖域</div>
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="font-mincho text-lg font-bold tracking-wider text-[#231F1B]">
                SANCTUM
              </h1>
              <span className="text-[11px] text-[#786E62] font-mincho hidden sm:inline">
                世界記憶録 · Arsip Kehidupan Dunia
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setAutoRotate((r) => !r)}
            className="washi-panel px-3 py-2.5 rounded-lg flex items-center gap-1.5 text-xs text-[#231F1B] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
            title={autoRotate ? 'Jeda rotasi dunia' : 'Putar dunia perlahan'}
          >
            {autoRotate ? (
              <Pause className="w-3.5 h-3.5 text-[#C84B31]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#4A6B5D]" />
            )}
            <span className="hidden md:inline">
              {autoRotate ? 'Rotasi Aktif' : 'Rotasi Dijeda'}
            </span>
          </button>

          <button
            onClick={togglePinningMode}
            className={`px-3 sm:px-4 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium transition-all cursor-pointer shadow-md border ${
              isPinningMode
                ? 'bg-[#231F1B] text-[#F3EDE0] border-[#B68D40]'
                : 'bg-[#C84B31] text-[#FAF6EE] border-[#C84B31] hover:bg-[#A53720]'
            }`}
          >
            <Feather className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">
              {isPinningMode ? 'Batal Pilih Titik' : 'Tulis Catatan'}
            </span>
            <span className="hidden md:inline">{isPinningMode ? '' : 'di Dunia'}</span>
          </button>
        </div>
      </header>

      {/* Pinning Mode Instruction Banner */}
      {isPinningMode && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 washi-panel px-5 py-2.5 rounded-full flex items-center gap-2.5 text-xs text-[#231F1B] border-[#C84B31]/50 shadow-lg">
          <Sparkles className="w-4 h-4 text-[#C84B31] animate-pulse-soft" />
          <span className="font-medium">
            Klik titik mana saja di bola dunia 3D untuk menyematkan kisah Anda pada koordinat tersebut.
          </span>
        </div>
      )}

      {/* Left Archive & Region Atlas Drawer */}
      <ArchiveSidebar
        stories={stories}
        selectedStoryId={selectedStory?.id ?? null}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen((o) => !o)}
        onSelectStory={handleSelectStory}
        onFocusRegion={handleFocusRegion}
      />

      {/* Right Story Reader Drawer */}
      {selectedStory && (
        <StoryReaderModal
          story={selectedStory}
          hasBlessed={blessedIds.includes(selectedStory.id)}
          onBless={handleBlessStory}
          onClose={() => setSelectedStory(null)}
          onFocusLocation={() => setFocusCoordinates({ ...selectedStory.coordinates })}
        />
      )}

      {/* Composer Modal when a coordinate is picked */}
      {draftCoordinates && (
        <StoryComposerModal
          coordinates={draftCoordinates}
          onCancel={() => setDraftCoordinates(null)}
          onSubmit={handleSubmitStory}
        />
      )}

      {/* Bottom Live Coordinate & Region HUD */}
      <footer className="fixed safe-bottom left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 pointer-events-none flex justify-center">
        <div className="washi-panel px-3.5 sm:px-4 py-2 rounded-full flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-[#231F1B] pointer-events-auto max-w-full truncate">
          {hoveredCoordinates && hoveredInfo ? (
            <>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C84B31]" />
                <span className="font-semibold">{hoveredInfo.region.name}</span>
                <span className="text-[#786E62] font-mincho hidden sm:inline">
                  ({hoveredInfo.region.japaneseName})
                </span>
              </div>
              <span className="text-[#342C24]/25">|</span>
              <span className="text-[#6C6358] hidden md:inline">
                {hoveredInfo.subLocation}
              </span>
              <span className="text-[#342C24]/25 hidden md:inline">|</span>
              <div className="flex items-center gap-1.5 font-mono-coord text-[11px] text-[#4A433B]">
                <Compass className="w-3 h-3 text-[#B68D40]" />
                <span>{formatCoordinates(hoveredCoordinates)}</span>
                <span className="text-[#786E62] hidden sm:inline">
                  · {getSectorCode(hoveredCoordinates)}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-[#6C6358]">
              <Compass className="w-3.5 h-3.5 text-[#C84B31]" />
              <span>
                Seret untuk memutar dunia · Scroll untuk zoom · Arahkan kursor untuk melihat daerah & koordinat
              </span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}

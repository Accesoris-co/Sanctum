import React, { useMemo, useState } from 'react';
import { Search, Compass, BookOpen, ChevronLeft, ChevronRight, Map } from 'lucide-react';
import { formatCoordinates, MOOD_META, WORLD_REGIONS } from '../data/worldRegions';
import { Coordinates, StoryEntry, StoryMood } from '../types/sanctum';

interface ArchiveSidebarProps {
  stories: StoryEntry[];
  selectedStoryId: string | null;
  isOpen: boolean;
  onToggle: () => void;
  onSelectStory: (story: StoryEntry) => void;
  onFocusRegion: (coords: Coordinates) => void;
}

export const ArchiveSidebar: React.FC<ArchiveSidebarProps> = ({
  stories,
  selectedStoryId,
  isOpen,
  onToggle,
  onSelectStory,
  onFocusRegion,
}) => {
  const [tab, setTab] = useState<'stories' | 'regions'>('stories');
  const [query, setQuery] = useState('');
  const [moodFilter, setMoodFilter] = useState<StoryMood | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');

  const filteredStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((s) => {
      if (moodFilter !== 'all' && s.mood !== moodFilter) return false;
      if (regionFilter !== 'all' && s.regionId !== regionFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        s.regionName.toLowerCase().includes(q) ||
        s.subLocation.toLowerCase().includes(q)
      );
    });
  }, [stories, query, moodFilter, regionFilter]);

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="washi-panel fixed left-3 sm:left-4 top-[4.75rem] sm:top-20 z-20 px-3 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium text-[#231F1B] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
        title="Buka Arsip Dunia"
      >
        <BookOpen className="w-4 h-4 text-[#C84B31]" />
        <span className="font-mincho">Arsip ({stories.length})</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#786E62]" />
      </button>
    );
  }

  return (
    <aside className="washi-panel fixed inset-x-3 bottom-16 max-h-[65vh] sm:inset-x-auto sm:left-4 sm:top-20 sm:bottom-20 sm:max-h-none sm:w-[360px] rounded-xl sm:rounded-lg z-20 flex flex-col overflow-hidden">
      {/* Header & Tabs */}
      <div className="px-4 pt-4 pb-3 border-b border-[#342C24]/15">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="hanko-seal w-6 h-6 text-[11px]">蔵</span>
            <div>
              <h2 className="font-mincho text-sm font-semibold text-[#231F1B]">
                Pustaka Sanctum
              </h2>
              <p className="text-[10px] text-[#786E62]">
                {stories.length} catatan kehidupan tercatat
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-1.5 rounded hover:bg-[#231F1B]/10 text-[#6C6358] cursor-pointer"
            title="Sembunyikan panel"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded bg-[#E8DFCE]/70 border border-[#342C24]/10 text-xs">
          <button
            onClick={() => setTab('stories')}
            className={`py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'stories'
                ? 'bg-[#FAF6EE] text-[#231F1B] font-medium shadow-xs'
                : 'text-[#6C6358] hover:text-[#231F1B]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Cerita ({filteredStories.length})</span>
          </button>
          <button
            onClick={() => setTab('regions')}
            className={`py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'regions'
                ? 'bg-[#FAF6EE] text-[#231F1B] font-medium shadow-xs'
                : 'text-[#6C6358] hover:text-[#231F1B]'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Wilayah ({WORLD_REGIONS.length})</span>
          </button>
        </div>
      </div>

      {tab === 'stories' ? (
        <>
          {/* Search & Filters */}
          <div className="px-4 py-3 space-y-2.5 border-b border-[#342C24]/10 bg-[#F4EDE0]/50">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#786E62] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul, penulis, wilayah..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded bg-[#FAF6EE] border border-[#342C24]/15 focus:outline-none focus:border-[#C84B31]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                onClick={() => setMoodFilter('all')}
                className={`px-2 py-0.5 rounded text-[11px] shrink-0 border cursor-pointer ${
                  moodFilter === 'all'
                    ? 'bg-[#231F1B] text-[#F3EDE0] border-[#231F1B]'
                    : 'bg-[#FAF6EE] text-[#6C6358] border-[#342C24]/15'
                }`}
              >
                Semua
              </button>
              {(Object.keys(MOOD_META) as StoryMood[]).map((mKey) => {
                const m = MOOD_META[mKey];
                const active = moodFilter === mKey;
                return (
                  <button
                    key={mKey}
                    onClick={() => setMoodFilter(active ? 'all' : mKey)}
                    className={`px-2 py-0.5 rounded text-[11px] shrink-0 border cursor-pointer ${
                      active
                        ? 'text-white border-transparent'
                        : 'bg-[#FAF6EE] text-[#6C6358] border-[#342C24]/15'
                    }`}
                    style={active ? { backgroundColor: m.color } : undefined}
                  >
                    {m.kanji} {m.label}
                  </button>
                );
              })}
            </div>

            {regionFilter !== 'all' && (
              <div className="flex items-center justify-between text-[11px] bg-[#C84B31]/10 text-[#C84B31] px-2.5 py-1 rounded">
                <span>
                  Filter:{' '}
                  {WORLD_REGIONS.find((r) => r.id === regionFilter)?.name ?? 'Samudra'}
                </span>
                <button
                  onClick={() => setRegionFilter('all')}
                  className="underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* Story List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {filteredStories.length === 0 ? (
              <div className="text-center py-10 px-4 text-xs text-[#786E62]">
                Belum ada catatan yang cocok dengan pencarian ini.
              </div>
            ) : (
              filteredStories.map((story) => {
                const mood = MOOD_META[story.mood];
                const isSelected = story.id === selectedStoryId;
                return (
                  <button
                    key={story.id}
                    onClick={() => onSelectStory(story)}
                    className={`w-full text-left p-3 rounded-md border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF6EE] border-[#C84B31] shadow-sm'
                        : 'bg-[#FAF6EE]/65 border-[#342C24]/12 hover:bg-[#FAF6EE] hover:border-[#342C24]/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded-xs"
                        style={{
                          color: mood.color,
                          backgroundColor: `${mood.color}16`,
                        }}
                      >
                        {mood.kanji} · {story.regionName}
                      </span>
                      <span className="hanko-seal w-5 h-5 text-[10px] shrink-0">
                        {story.authorSeal}
                      </span>
                    </div>

                    <h3 className="font-mincho text-sm font-semibold text-[#231F1B] leading-snug mb-1">
                      {story.title}
                    </h3>
                    <p className="text-[11px] text-[#6C6358] line-clamp-2 leading-relaxed mb-2">
                      {story.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-[#786E62]">
                      <span className="font-medium text-[#4A433B]">{story.author}</span>
                      <span className="font-mono-coord">
                        {formatCoordinates(story.coordinates)}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </>
      ) : (
        /* Regions Atlas Tab */
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {WORLD_REGIONS.map((region) => {
            const count = stories.filter((s) => s.regionId === region.id).length;
            return (
              <div
                key={region.id}
                className="p-3 rounded-md bg-[#FAF6EE]/75 border border-[#342C24]/12 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: region.accentColor }}
                      />
                      <h3 className="font-mincho text-sm font-semibold text-[#231F1B]">
                        {region.name}
                      </h3>
                    </div>
                    <p className="text-[11px] text-[#786E62] font-mincho">
                      {region.japaneseName} · {region.romaji}
                    </p>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E8DFCE] text-[#4A433B]">
                    {count} kisah
                  </span>
                </div>

                <p className="text-[11px] text-[#4A433B] leading-relaxed">
                  {region.description}
                </p>

                <div className="flex items-center justify-between pt-1 border-t border-[#342C24]/10 text-[11px]">
                  <button
                    onClick={() => onFocusRegion(region.center)}
                    className="flex items-center gap-1 text-[#C84B31] hover:underline cursor-pointer font-medium"
                  >
                    <Compass className="w-3 h-3" />
                    <span>Terbang ke Wilayah</span>
                  </button>
                  <button
                    onClick={() => {
                      setRegionFilter(region.id);
                      setTab('stories');
                    }}
                    className="text-[#6C6358] hover:text-[#231F1B] cursor-pointer"
                  >
                    Lihat Cerita →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
};

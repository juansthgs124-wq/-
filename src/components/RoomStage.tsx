import React, { useState } from 'react';
import { Check, Lock, Search, Sparkles } from 'lucide-react';
import { RoomChapter, RoomHotspot } from '../data/gameChapters';
import { soundFx } from '../utils/soundFx';

interface RoomStageProps {
  chapter: RoomChapter;
  solvedHotspots: string[];
  onSelectHotspot: (hotspot: RoomHotspot) => void;
}

export const RoomStage: React.FC<RoomStageProps> = ({
  chapter,
  solvedHotspots,
  onSelectHotspot,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-3">
      {/* Interactive 4:3 Room Scene */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-[#0C1017] shadow-xl select-none">
        {!imgError ? (
          <img
            src={chapter.imageUrl}
            alt={chapter.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover brightness-95"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0E131B] to-red-950/30 p-6 text-center">
            <Search className="w-10 h-10 text-slate-500 mb-3" />
            <p className="text-base font-bold text-slate-200">{chapter.location}</p>
            <p className="text-sm text-slate-400 mt-1">{chapter.topic}</p>
          </div>
        )}

        {/* Atmospheric vignette overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, transparent 38%, rgba(5, 7, 10, 0.72) 100%)',
          }}
        />

        {/* Subtle bottom caption inside scene */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 flex items-center justify-between text-xs text-slate-300">
          <span className="font-medium text-slate-100">{chapter.location}</span>
          <span>화면 속 표식이나 아래 목록을 눌러 조사하세요</span>
        </div>

        {/* Clickable Hotspot Markers */}
        {chapter.hotspots.map((spot) => {
          const isSolved = solvedHotspots.includes(spot.id);
          const isKeypad = spot.type === 'keypad';

          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                onSelectHotspot(spot);
              }}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
              }}
              aria-label={`${spot.label} (${isSolved ? '조사 완료' : '미조사'})`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-full"
            >
              <span
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border shadow-lg transition-transform duration-150 group-hover:scale-110 group-active:scale-95 ${
                  isSolved
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
                    : isKeypad
                    ? 'bg-red-950/90 border-red-400 text-red-200'
                    : 'bg-slate-950/90 border-amber-400 text-amber-300'
                }`}
              >
                {isSolved ? (
                  <Check className="w-4 h-4" />
                ) : isKeypad ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
              </span>
              <span className="mt-1 px-2 py-0.5 rounded bg-black/85 border border-slate-700/80 text-[11px] font-medium text-slate-100 whitespace-nowrap shadow">
                {spot.shortTag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quick Accessible Object Strip (Thumb-friendly mobile & keyboard access) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {chapter.hotspots.map((spot) => {
          const isSolved = solvedHotspots.includes(spot.id);
          const isKeypad = spot.type === 'keypad';

          return (
            <button
              key={`btn-${spot.id}`}
              type="button"
              onClick={() => {
                soundFx.playClick();
                onSelectHotspot(spot);
              }}
              className={`min-h-[46px] px-3 py-2 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 ${
                isSolved
                  ? 'bg-emerald-950/30 border-emerald-800/70 text-emerald-200 hover:bg-emerald-950/50'
                  : isKeypad
                  ? 'bg-red-950/30 border-red-800/70 text-red-100 hover:bg-red-950/50'
                  : 'bg-[#141923] border-slate-800 text-slate-200 hover:border-amber-500/60 hover:bg-slate-800/70'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{spot.label}</div>
                <div className="text-[11px] text-slate-400">
                  {isSolved ? '조사 완료' : isKeypad ? '자물쇠 입력' : '단서 조사'}
                </div>
              </div>
              {isSolved ? (
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : isKeypad ? (
                <Lock className="w-4 h-4 text-red-400 shrink-0" />
              ) : (
                <Search className="w-4 h-4 text-amber-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

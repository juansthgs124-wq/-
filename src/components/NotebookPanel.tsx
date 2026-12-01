import React from 'react';
import { BookOpen, CheckCircle2, Circle, HelpCircle, KeyRound } from 'lucide-react';
import { ClueReward, RoomChapter, RoomHotspot } from '../data/gameChapters';
import { soundFx } from '../utils/soundFx';

export type NotebookTab = 'clues' | 'checklist' | 'hints';

interface NotebookPanelProps {
  chapter: RoomChapter;
  activeTab: NotebookTab;
  onChangeTab: (tab: NotebookTab) => void;
  clues: ClueReward[];
  solvedHotspots: string[];
  revealedHintLevel: number;
  onRevealHint: () => void;
  onSelectHotspot: (hotspot: RoomHotspot) => void;
}

export const NotebookPanel: React.FC<NotebookPanelProps> = ({
  chapter,
  activeTab,
  onChangeTab,
  clues,
  solvedHotspots,
  revealedHintLevel,
  onRevealHint,
  onSelectHotspot,
}) => {
  return (
    <div className="bg-[#12161F] border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Segmented Control Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1.5 bg-[#0C1017] border-b border-slate-800">
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onChangeTab('clues');
          }}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'clues'
              ? 'bg-slate-800 text-amber-300'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>단서 ({clues.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onChangeTab('checklist');
          }}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'checklist'
              ? 'bg-slate-800 text-emerald-300'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>탐색 목록</span>
        </button>
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onChangeTab('hints');
          }}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'hints'
              ? 'bg-slate-800 text-sky-300'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          <span>힌트</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
        {activeTab === 'clues' && (
          <div className="space-y-3">
            {clues.length === 0 ? (
              <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl text-slate-400 text-sm space-y-2">
                <BookOpen className="w-7 h-7 mx-auto text-slate-600" />
                <p>아직 수집한 단서가 없습니다.</p>
                <p className="text-xs text-slate-500">
                  방 안의 물건을 조사하면 암호 조각과 윤리 원칙이 이곳에 기록됩니다.
                </p>
              </div>
            ) : (
              clues.map((clue) => (
                <div
                  key={clue.id}
                  className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">{clue.pillar}</span>
                    {clue.codeFragment && (
                      <span className="font-mono-num text-xs font-bold text-amber-300">
                        코드 {clue.codeFragment}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-100">
                    {clue.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {clue.summary}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'checklist' && (
          <div className="space-y-2.5">
            <p className="text-xs text-slate-400 mb-2">
              {chapter.objectiveSummary}
            </p>
            {chapter.hotspots.map((spot) => {
              const done = solvedHotspots.includes(spot.id);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onSelectHotspot(spot);
                  }}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#0B0E14] border border-slate-800 hover:border-slate-700 flex items-center justify-between gap-3 text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : spot.type === 'keypad' ? (
                      <KeyRound className="w-4 h-4 text-red-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <span
                      className={`text-sm truncate ${
                        done ? 'text-slate-400 line-through' : 'text-slate-100 font-medium'
                      }`}
                    >
                      {spot.label}
                    </span>
                  </div>
                  <span
                    className={`text-xs whitespace-nowrap shrink-0 ${
                      done ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {done ? '완료' : '조사하기'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'hints' && (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              문제가 어렵다면 단계별 힌트를 열어보세요. 힌트 확인은 신뢰도를 깎지 않습니다.
            </p>

            {revealedHintLevel >= 1 && (
              <div className="bg-[#0B0E14] border border-sky-900/60 rounded-xl p-3.5 space-y-1">
                <div className="text-xs font-semibold text-sky-400">
                  1단계 방향 힌트
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {chapter.hints[0]}
                </p>
              </div>
            )}

            {revealedHintLevel >= 2 && (
              <div className="bg-[#0B0E14] border border-amber-900/60 rounded-xl p-3.5 space-y-1">
                <div className="text-xs font-semibold text-amber-400">
                  2단계 핵심 정답 힌트
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {chapter.hints[1]}
                </p>
              </div>
            )}

            {revealedHintLevel < 2 && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onRevealHint();
                }}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors"
              >
                {revealedHintLevel === 0
                  ? '1단계 힌트 보기'
                  : '2단계 핵심 힌트 보기'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

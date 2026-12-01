import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { GAME_CHAPTERS, TITLE_COVER_IMAGE } from '../data/gameChapters';
import { soundFx } from '../utils/soundFx';

type MenuMode = 'story' | 'timeattack' | 'practice';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  savedChapterTitle?: string;
  timeAttackBestScore: number;
  onStartNew: () => void;
  onContinue: () => void;
  onStartTimeAttack: () => void;
  onStartChapter: (chapterIndex: number) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedProgress,
  savedChapterTitle,
  timeAttackBestScore,
  onStartNew,
  onContinue,
  onStartTimeAttack,
  onStartChapter,
}) => {
  const [selectedMode, setSelectedMode] = useState<MenuMode>('story');

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100 flex flex-col">
      {/* Hero Layout */}
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 gap-6 lg:gap-10 items-center">
        {/* Left Visual Cover */}
        <div className="w-full lg:col-span-7 relative rounded-2xl overflow-hidden border border-slate-800 aspect-[16/10] sm:aspect-[16/9] shadow-2xl bg-[#0D1117]">
          <img
            src={TITLE_COVER_IMAGE}
            alt="자정의 어두운 중학교 복도"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover animate-flicker"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/45 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
            <span>중학교 디지털 윤리 · 리터러시 미스터리</span>
            <span className="font-mono-num text-red-400">23:59</span>
          </div>
        </div>

        {/* Right Title & Mode Selector */}
        <div className="w-full lg:col-span-5 space-y-5">
          <div className="space-y-2.5">
            <div className="text-xs sm:text-sm text-amber-400 font-medium">
              중학교 1~3학년 대상 · 3가지 플레이 모드
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
              암호명: 제로룸
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              밤 11시 59분, 모든 문이 잠긴 학교 안. 가짜뉴스, 단톡방 폭력,
              딥페이크와 피싱 함정을 피해 교문 밖으로 탈출하세요.
            </p>
          </div>

          {/* 3-Mode Segmented Selector */}
          <div
            role="tablist"
            aria-label="게임 모드 선택"
            className="grid grid-cols-3 gap-1 p-1 bg-[#12161E] border border-slate-800 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'story'}
              onClick={() => {
                soundFx.playClick();
                setSelectedMode('story');
              }}
              className={`min-h-[44px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                selectedMode === 'story'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>스토리 탈출</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'timeattack'}
              onClick={() => {
                soundFx.playClick();
                setSelectedMode('timeattack');
              }}
              className={`min-h-[44px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                selectedMode === 'timeattack'
                  ? 'bg-red-950/90 text-red-200 border border-red-800/70'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>180초 경보</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'practice'}
              onClick={() => {
                soundFx.playClick();
                setSelectedMode('practice');
              }}
              className={`min-h-[44px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                selectedMode === 'practice'
                  ? 'bg-slate-800 text-amber-300 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span>구역 선택</span>
            </button>
          </div>

          {/* MODE 1: STORY ESCAPE */}
          {selectedMode === 'story' && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                방송실부터 교문 경비실까지 4개 구역의 단서를 탐색하고 4자리 보안
                자물쇠를 풀며 순서대로 탈출하는 본편 모드입니다.
              </p>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onContinue();
                  }}
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base transition-colors flex items-center justify-center gap-2"
                >
                  <span>이어하기 ({savedChapterTitle})</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onStartNew();
                }}
                className={`w-full min-h-[52px] px-6 py-3.5 rounded-xl font-bold text-base transition-colors flex items-center justify-center gap-2 ${
                  hasSavedProgress
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                    : 'bg-red-700 hover:bg-red-600 text-white'
                }`}
              >
                <span>{hasSavedProgress ? '처음부터 새로 시작' : '스토리 탈출 시작'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* MODE 2: 180s TIME ATTACK */}
          {selectedMode === 'timeattack' && (
            <div className="space-y-3">
              <div className="bg-[#12161E] border border-red-900/60 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-red-400 font-semibold">
                    제한 시간 180초 · 무작위 10대 위기 사건
                  </span>
                  {timeAttackBestScore > 0 && (
                    <span className="font-mono-num text-amber-300">
                      최고 {timeAttackBestScore}점
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  스미싱 문자, 게임 계정 사기, SNS 사칭, 무료 Wi-Fi 보안 등
                  실생활 디지털 위기 10가지를 제한 시간 내에 빠르게 차단하세요.
                  오답 시 시간이 15초 줄어듭니다.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onStartTimeAttack();
                }}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
              >
                <Clock className="w-5 h-5" />
                <span>180초 심야 경보 시작</span>
              </button>
            </div>
          )}

          {/* MODE 3: CHAPTER SELECT / PRACTICE */}
          {selectedMode === 'practice' && (
            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm text-slate-400">
                원하는 학습 주제의 구역을 바로 선택해 탐색할 수 있습니다.
              </p>
              <div className="space-y-2">
                {GAME_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onStartChapter(idx);
                    }}
                    className="w-full min-h-[52px] px-4 py-2.5 rounded-xl bg-[#12161E] hover:bg-slate-800 border border-slate-800 hover:border-amber-500/60 text-left transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-100 truncate">
                        0{ch.chapterNumber}. {ch.location}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {ch.topic}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

interface VictoryScreenProps {
  trustScore: number;
  mistakesCount: number;
  elapsedSeconds: number;
  onRestart: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  trustScore,
  mistakesCount,
  elapsedSeconds,
  onRestart,
}) => {
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100 py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header Card */}
        <div className="bg-[#12161E] border border-emerald-800/70 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-950/80 border border-emerald-600/60 flex items-center justify-center mx-auto text-emerald-400">
            <Award className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <div className="text-xs sm:text-sm text-emerald-400 font-semibold">
              최종 탈출 성공 · 디지털 시민 인증
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white text-balance">
              자정의 제로룸을 무사히 탈출했습니다
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              가짜뉴스, 사이버 폭력, 딥페이크와 저작권 함정까지 모든 시련을
              올바른 디지털 윤리와 리터러시 판단으로 통과했습니다.
            </p>
          </div>

          {/* 3 Stat Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg mx-auto">
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">남은 신뢰도</div>
              <div className="font-mono-num text-xl sm:text-2xl font-bold text-emerald-400 mt-1">
                {trustScore}%
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">함정 실수</div>
              <div className="font-mono-num text-xl sm:text-2xl font-bold text-amber-300 mt-1">
                {mistakesCount}회
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">탈출 시간</div>
              <div className="font-mono-num text-xl sm:text-2xl font-bold text-slate-100 mt-1">
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Educational Takeaways Summary */}
        <div className="bg-[#12161E] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <h2>오늘 익힌 디지털 윤리·리터러시 핵심 정리</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GAME_CHAPTERS.map((ch) => (
              <div
                key={ch.id}
                className="bg-[#0B0E14] border border-slate-800 rounded-xl p-4 space-y-2.5"
              >
                <div className="text-xs text-amber-400 font-semibold">
                  0{ch.chapterNumber}. {ch.topic}
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {ch.takeawayPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onRestart();
          }}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-bold text-base transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>처음부터 다시 도전하기</span>
        </button>
      </div>
    </div>
  );
};

interface GameOverScreenProps {
  chapterTitle: string;
  lastErrorReason: string;
  onRetryChapter: () => void;
  onRestartAll: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  chapterTitle,
  lastErrorReason,
  onRetryChapter,
  onRestartAll,
}) => {
  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-[#12161E] border border-red-800/80 rounded-2xl p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-red-950 border border-red-600/70 flex items-center justify-center mx-auto text-red-400">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <div className="text-xs text-red-400 font-semibold">
            신뢰도 0% · 탈출 실패
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            디지털 함정에 갇히고 말았습니다
          </h1>
          <p className="text-sm text-slate-300">
            위치: {chapterTitle}
          </p>
        </div>

        {lastErrorReason && (
          <div className="bg-red-950/40 border border-red-900/70 rounded-xl p-4 text-sm text-red-100 text-left leading-relaxed">
            <div className="text-xs font-bold text-red-300 mb-1">마지막 함정 원인</div>
            <p>{lastErrorReason}</p>
          </div>
        )}

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onRetryChapter();
            }}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>이 구역부터 다시 도전하기</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onRestartAll();
            }}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-colors"
          >
            처음 화면으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};

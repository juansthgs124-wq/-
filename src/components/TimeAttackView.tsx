import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Home,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TIME_ATTACK_CASES, EmergencyCase } from '../data/timeAttackCases';
import { TITLE_COVER_IMAGE } from '../data/gameChapters';
import { soundFx } from '../utils/soundFx';

interface TimeAttackViewProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onExitToMenu: () => void;
}

const BEST_SCORE_KEY = 'zeroroom_timeattack_best_v1';
const INITIAL_TIME = 180;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(): EmergencyCase[] {
  return shuffleArray(TIME_ATTACK_CASES).map((item) => ({
    ...item,
    options: shuffleArray(item.options),
  }));
}

export const TimeAttackView: React.FC<TimeAttackViewProps> = ({
  isMuted,
  onToggleMute,
  onExitToMenu,
}) => {
  const [deck, setDeck] = useState<EmergencyCase[]>(() => buildDeck());
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TIME);
  const [trustScore, setTrustScore] = useState<number>(100);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [solvedCurrent, setSolvedCurrent] = useState<boolean>(false);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    text: string;
  } | null>(null);
  const [shake, setShake] = useState<boolean>(false);
  const [status, setStatus] = useState<'PLAYING' | 'CLEARED' | 'FAILED'>('PLAYING');
  const [failReason, setFailReason] = useState<string>('');
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const currentCase = deck[currentIdx];

  // Countdown timer
  useEffect(() => {
    if (status !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          soundFx.playErrorBuzz();
          setFailReason('제한 시간 180초가 모두 지났습니다.');
          setStatus('FAILED');
          return 0;
        }
        if (prev <= 16) {
          soundFx.playTick(true);
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  // Save best score on finish
  useEffect(() => {
    if (status === 'PLAYING') return;
    const finalTotal =
      status === 'CLEARED' ? score + timeLeft * 5 : score;
    if (finalTotal > bestScore) {
      setBestScore(finalTotal);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(finalTotal));
      } catch {
        // ignore storage error
      }
    }
  }, [status, score, timeLeft, bestScore]);

  const finalScore = useMemo(() => {
    return status === 'CLEARED' ? score + timeLeft * 5 : score;
  }, [status, score, timeLeft]);

  const handleRestart = () => {
    soundFx.playClick();
    setDeck(buildDeck());
    setCurrentIdx(0);
    setTimeLeft(INITIAL_TIME);
    setTrustScore(100);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setMistakes(0);
    setSolvedCurrent(false);
    setSelectedOptId(null);
    setFeedback(null);
    setFailReason('');
    setStatus('PLAYING');
  };

  const handlePickOption = (opt: EmergencyCase['options'][number]) => {
    if (solvedCurrent || status !== 'PLAYING') return;
    setSelectedOptId(opt.id);

    if (opt.isCorrect) {
      soundFx.playClueFound();
      const nextCombo = combo + 1;
      const gained = 100 + Math.max(0, nextCombo - 1) * 25;
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setScore((prev) => prev + gained);
      setSolvedCurrent(true);
      setFeedback({
        isCorrect: true,
        text: opt.explanation,
      });
    } else {
      soundFx.playErrorBuzz();
      setShake(true);
      setTimeout(() => setShake(false), 380);
      setCombo(0);
      setMistakes((prev) => prev + 1);
      setFeedback({
        isCorrect: false,
        text: `${opt.explanation} (시간 -15초 · 신뢰도 -20%)`,
      });

      setTimeLeft((prev) => {
        const next = Math.max(0, prev - 15);
        if (next <= 0) {
          setFailReason('오답 시간 패널티로 제한 시간이 종료되었습니다.');
          setStatus('FAILED');
        }
        return next;
      });

      setTrustScore((prev) => {
        const next = Math.max(0, prev - 20);
        if (next <= 0) {
          setFailReason('잘못된 판단이 누적되어 디지털 신뢰도가 0%가 되었습니다.');
          setStatus('FAILED');
        }
        return next;
      });
    }
  };

  const handleNextCase = () => {
    soundFx.playClick();
    if (currentIdx + 1 >= deck.length) {
      soundFx.playUnlock();
      setStatus('CLEARED');
      return;
    }
    setCurrentIdx((prev) => prev + 1);
    setSolvedCurrent(false);
    setSelectedOptId(null);
    setFeedback(null);
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const isTimeUrgent = timeLeft <= 30;
  const isTrustLow = trustScore <= 40;

  if (status !== 'PLAYING') {
    const isCleared = status === 'CLEARED';
    return (
      <div className="min-h-screen bg-[#090B0E] text-slate-100 flex items-center justify-center p-4 sm:p-6">
        <div
          className={`max-w-lg w-full bg-[#12161E] border rounded-2xl p-6 sm:p-8 text-center space-y-6 ${
            isCleared ? 'border-emerald-700/80' : 'border-red-800/80'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
              isCleared
                ? 'bg-emerald-950/70 border-emerald-600/60 text-emerald-400'
                : 'bg-red-950/70 border-red-600/60 text-red-400'
            }`}
          >
            {isCleared ? (
              <Award className="w-8 h-8" />
            ) : (
              <ShieldAlert className="w-8 h-8" />
            )}
          </div>

          <div className="space-y-2">
            <div
              className={`text-xs font-semibold ${
                isCleared ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              180초 심야 경보 모드 · {isCleared ? '전원 방어 성공' : '방어 실패'}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {isCleared
                ? '모든 심야 디지털 위협을 차단했습니다'
                : '경보 차단에 실패했습니다'}
            </h1>
            {!isCleared && failReason && (
              <p className="text-sm text-red-200">{failReason}</p>
            )}
            {isCleared && (
              <p className="text-sm text-slate-300">
                남은 시간 보너스(+{timeLeft * 5}점)가 합산되었습니다.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">최종 점수</div>
              <div className="font-mono-num text-xl font-bold text-amber-300 mt-1">
                {finalScore}
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">최고 기록</div>
              <div className="font-mono-num text-xl font-bold text-slate-100 mt-1">
                {Math.max(bestScore, finalScore)}
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">최대 콤보</div>
              <div className="font-mono-num text-xl font-bold text-emerald-400 mt-1">
                {maxCombo}연속
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-400">실수 횟수</div>
              <div className="font-mono-num text-xl font-bold text-red-300 mt-1">
                {mistakes}회
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleRestart}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>180초 모드 다시 도전</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onExitToMenu();
              }}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-colors"
            >
              모드 선택 화면으로
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#090B0E] text-slate-100 flex flex-col relative ${
        shake ? 'animate-shake' : ''
      }`}
    >
      {/* Subtle atmospheric backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-20">
        <img
          src={TITLE_COVER_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#090B0E]/85" />
      </div>

      {/* Top HUD Bar */}
      <header className="sticky top-0 z-30 h-14 bg-[#0D1117]/95 backdrop-blur-md border-b border-slate-800 px-3 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-display font-bold text-base sm:text-lg text-white whitespace-nowrap shrink-0">
            심야 경보
          </span>
          <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="font-mono-num text-xs sm:text-sm text-slate-300 whitespace-nowrap">
            사건 {currentIdx + 1} / {deck.length}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Timer */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${
              isTimeUrgent
                ? 'bg-red-950/80 border-red-600 text-red-200'
                : 'bg-slate-900 border-slate-700 text-amber-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{isTimeUrgent ? '긴급' : '남은 시간'}</span>
            <span className="font-mono-num">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          </div>

          {/* Trust */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${
              isTrustLow
                ? 'bg-red-950/60 border-red-700 text-red-200'
                : 'bg-slate-900 border-slate-700 text-slate-200'
            }`}
          >
            {isTrustLow ? (
              <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            )}
            <span>신뢰도</span>
            <span className="font-mono-num">{trustScore}%</span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? '효과음 켜기' : '효과음 끄기'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-slate-500" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onExitToMenu();
            }}
            aria-label="처음 화면으로"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Challenge Area */}
      <main className="relative z-10 flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-center space-y-5">
        {/* Score & Combo Strip (Mobile also shows trust here) */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-300 px-1">
          <div className="flex items-center gap-3">
            <span>
              점수 <strong className="font-mono-num text-amber-300">{score}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Flame className="w-4 h-4 text-amber-400" />
              <strong className="font-mono-num text-slate-100">{combo}연속</strong>
            </span>
          </div>
          <div className="sm:hidden flex items-center gap-1.5">
            <span>신뢰도</span>
            <strong
              className={`font-mono-num ${
                isTrustLow ? 'text-red-400' : 'text-emerald-400'
              }`}
            >
              {trustScore}%
            </strong>
          </div>
        </div>

        {/* Scenario Card */}
        <div className="bg-[#12161F]/95 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-2xl">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-red-400 font-medium">
              <span>{currentCase.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">{currentCase.urgencyText}</span>
            </div>
            <div className="text-sm font-semibold text-amber-300">
              발신: {currentCase.senderOrSource}
            </div>
            <p className="text-base sm:text-lg font-medium text-white leading-relaxed pt-1">
              {currentCase.scenario}
            </p>
          </div>

          {/* Choices */}
          <div className="space-y-3">
            {currentCase.options.map((opt, idx) => {
              const isPicked = selectedOptId === opt.id;
              const showCorrect =
                (solvedCurrent && opt.isCorrect) || (isPicked && opt.isCorrect);
              const showWrong = isPicked && !opt.isCorrect;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={solvedCurrent}
                  onClick={() => handlePickOption(opt)}
                  className={`w-full min-h-[54px] text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                    showCorrect
                      ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100'
                      : showWrong
                      ? 'bg-red-950/60 border-red-500 text-red-100'
                      : solvedCurrent
                      ? 'bg-slate-900/40 border-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-slate-900/90 border-slate-700 hover:border-amber-400/70 hover:bg-slate-800 text-slate-100'
                  }`}
                >
                  <span className="font-mono-num text-xs font-bold mt-1 px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-snug">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`rounded-xl p-4 border text-sm leading-relaxed space-y-2 ${
                feedback.isCorrect
                  ? 'bg-emerald-950/40 border-emerald-700/80 text-emerald-100'
                  : 'bg-red-950/50 border-red-700/80 text-red-100'
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {feedback.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>위협 차단 완료</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>잘못된 대응 · 다시 올바른 행동을 고르세요</span>
                  </>
                )}
              </div>
              <p>{feedback.text}</p>
            </div>
          )}

          {solvedCurrent && (
            <button
              type="button"
              onClick={handleNextCase}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
            >
              <span>
                {currentIdx + 1 >= deck.length
                  ? '최종 결과 확인하기'
                  : '다음 사건으로 이동'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

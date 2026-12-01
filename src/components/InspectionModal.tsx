import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  KeyRound,
  FileSearch,
  Delete,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { RoomHotspot, PuzzleOption } from '../data/gameChapters';
import { soundFx } from '../utils/soundFx';

interface InspectionModalProps {
  hotspot: RoomHotspot;
  isSolved: boolean;
  isFinalChapter: boolean;
  collectedCodeFragments: string[];
  onClose: () => void;
  onSolveHotspot: (hotspot: RoomHotspot) => void;
  onMistake: (penalty: number, reason: string) => void;
  onUnlockChapter: () => void;
}

export const InspectionModal: React.FC<InspectionModalProps> = ({
  hotspot,
  isSolved,
  isFinalChapter,
  collectedCodeFragments,
  onClose,
  onSolveHotspot,
  onMistake,
  onUnlockChapter,
}) => {
  const [selectedOption, setSelectedOption] = useState<PuzzleOption | null>(null);
  const [puzzlePassed, setPuzzlePassed] = useState<boolean>(isSolved);
  const [keypadValue, setKeypadValue] = useState<string>('');
  const [keypadError, setKeypadError] = useState<string | null>(null);
  const [keypadUnlocked, setKeypadUnlocked] = useState<boolean>(false);
  const [localShake, setLocalShake] = useState<boolean>(false);

  useEffect(() => {
    setSelectedOption(null);
    setPuzzlePassed(isSolved);
    setKeypadValue('');
    setKeypadError(null);
    setKeypadUnlocked(false);
  }, [hotspot.id, isSolved]);

  const triggerLocalShake = () => {
    setLocalShake(true);
    setTimeout(() => setLocalShake(false), 380);
  };

  const handleOptionSelect = (option: PuzzleOption) => {
    if (puzzlePassed) return;
    setSelectedOption(option);
    if (option.isCorrect) {
      soundFx.playClueFound();
      setPuzzlePassed(true);
      onSolveHotspot(hotspot);
    } else {
      soundFx.playErrorBuzz();
      triggerLocalShake();
      onMistake(20, option.feedback);
    }
  };

  const handleClueConfirm = () => {
    soundFx.playClueFound();
    if (!isSolved) {
      onSolveHotspot(hotspot);
    }
    onClose();
  };

  const handleKeypadPress = (digit: string) => {
    if (keypadUnlocked) return;
    soundFx.playKeypadBeep(digit);
    setKeypadError(null);
    if (keypadValue.length < 4) {
      setKeypadValue((prev) => prev + digit);
    }
  };

  const handleKeypadBackspace = () => {
    if (keypadUnlocked) return;
    soundFx.playClick();
    setKeypadError(null);
    setKeypadValue((prev) => prev.slice(0, -1));
  };

  const handleKeypadSubmit = () => {
    if (keypadUnlocked) return;
    if (keypadValue.length < 4) {
      soundFx.playErrorBuzz();
      setKeypadError('4자리 숫자를 모두 입력해 주세요.');
      triggerLocalShake();
      return;
    }

    if (keypadValue === hotspot.keypadAnswer) {
      soundFx.playUnlock();
      setKeypadUnlocked(true);
      setKeypadError(null);
    } else {
      soundFx.playErrorBuzz();
      triggerLocalShake();
      setKeypadValue('');
      setKeypadError('비밀번호가 일치하지 않습니다. 수집한 단서를 다시 확인하세요.');
      onMistake(15, '잘못된 보안 암호를 입력해 경보 장치가 울렸습니다.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-hotspot-title"
    >
      <div
        className={`w-full sm:max-w-xl max-h-[88vh] overflow-y-auto bg-[#12161E] border border-slate-700/80 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col ${
          localShake ? 'animate-shake' : ''
        }`}
      >
        {/* Drag handle for mobile bottom sheet feel */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-700" />
        </div>

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 sm:pt-5 pb-4 border-b border-slate-800 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <span>{hotspot.shortTag}</span>
              <span aria-hidden="true">·</span>
              <span>{isSolved || keypadUnlocked ? '조사 완료' : '조사 진행 중'}</span>
            </div>
            <h2
              id="modal-hotspot-title"
              className="text-lg sm:text-xl font-bold text-slate-100 leading-snug"
            >
              {hotspot.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            aria-label="창 닫기"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-5 text-[15px] leading-relaxed">
          {/* Atmospheric description */}
          <p className="text-slate-300 bg-[#0B0E14] border border-slate-800/90 rounded-xl px-4 py-3 text-sm">
            {hotspot.atmosphereText}
          </p>

          {/* TYPE 1: CLUE NOTE */}
          {hotspot.type === 'clue' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-base">
                <FileSearch className="w-5 h-5 shrink-0" />
                <h3>{hotspot.clueTitle}</h3>
              </div>
              <ul className="space-y-2.5 bg-slate-900/70 border border-slate-800 rounded-xl p-4 text-slate-200 text-sm sm:text-[15px]">
                {hotspot.clueBody?.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={handleClueConfirm}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{isSolved ? '단서 확인 완료' : '단서 노트에 기록하기'}</span>
              </button>
            </div>
          )}

          {/* TYPE 2: INTERACTIVE PUZZLE */}
          {hotspot.type === 'puzzle' && (
            <div className="space-y-4">
              {hotspot.puzzleTitle && (
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {hotspot.puzzleTitle}
                </h3>
              )}
              {hotspot.puzzlePrompt && (
                <p className="text-slate-200 text-sm sm:text-[15px]">
                  {hotspot.puzzlePrompt}
                </p>
              )}

              {/* Context evidence documents / screens */}
              {hotspot.puzzleContextItems && hotspot.puzzleContextItems.length > 0 && (
                <div className="space-y-3">
                  {hotspot.puzzleContextItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0B0E14] border border-slate-700/70 rounded-xl p-4 space-y-1.5"
                    >
                      <div className="text-xs font-semibold text-amber-400">
                        {item.badge}
                      </div>
                      <div className="font-bold text-slate-100 text-sm sm:text-base">
                        {item.headline}
                      </div>
                      <div className="text-xs text-slate-400 font-mono-num">
                        {item.meta}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 pt-1">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Answer options */}
              <div className="space-y-2.5 pt-1">
                {hotspot.options?.map((option, idx) => {
                  const isPicked = selectedOption?.id === option.id;
                  const showRightStyle =
                    (puzzlePassed && option.isCorrect) ||
                    (isPicked && option.isCorrect);
                  const showWrongStyle = isPicked && !option.isCorrect;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={puzzlePassed}
                      onClick={() => handleOptionSelect(option)}
                      className={`w-full min-h-[52px] text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                        showRightStyle
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100'
                          : showWrongStyle
                          ? 'bg-red-950/60 border-red-500 text-red-100'
                          : puzzlePassed
                          ? 'bg-slate-900/40 border-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-slate-900/80 border-slate-700 hover:border-amber-400/70 hover:bg-slate-800/80 text-slate-100'
                      }`}
                    >
                      <span className="font-mono-num text-xs font-bold mt-1 px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm sm:text-[15px] leading-snug">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Educational Feedback Banner */}
              {(selectedOption || puzzlePassed) && (
                <div
                  className={`rounded-xl p-4 border text-sm leading-relaxed space-y-2 ${
                    puzzlePassed
                      ? 'bg-emerald-950/40 border-emerald-700/70 text-emerald-100'
                      : 'bg-red-950/50 border-red-700/80 text-red-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {puzzlePassed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>검증 성공</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>함정 경고 · 신뢰도 -20%</span>
                      </>
                    )}
                  </div>
                  <p>
                    {selectedOption?.feedback ??
                      hotspot.options?.find((o) => o.isCorrect)?.feedback}
                  </p>
                  {puzzlePassed && hotspot.clueReward?.codeFragment && (
                    <div className="pt-1 font-mono-num text-amber-300 font-bold">
                      획득 코드: {hotspot.clueReward.codeFragment}
                    </div>
                  )}
                </div>
              )}

              {puzzlePassed && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onClose();
                  }}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
                >
                  <span>현장으로 돌아가기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* TYPE 3: DIGITAL KEYPAD LOCK */}
          {hotspot.type === 'keypad' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-slate-100 font-bold">
                  <Lock className="w-5 h-5 text-red-400 shrink-0" />
                  <h3>{hotspot.keypadTitle}</h3>
                </div>
                {collectedCodeFragments.length > 0 && (
                  <span className="text-xs font-mono-num text-amber-300">
                    수집 코드: {collectedCodeFragments.join(' · ')}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-400">
                {hotspot.keypadHint}
              </p>

              {/* LED Display */}
              <div className="bg-[#07090C] border border-slate-700 rounded-xl py-4 px-5 flex items-center justify-center gap-3">
                {[0, 1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className={`w-12 h-14 rounded-lg border flex items-center justify-center font-mono-num text-2xl font-bold ${
                      keypadUnlocked
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300'
                        : keypadValue[slot]
                        ? 'border-amber-500/80 bg-slate-900 text-amber-300'
                        : 'border-slate-800 bg-slate-950 text-slate-600'
                    }`}
                  >
                    {keypadValue[slot] || '_'}
                  </div>
                ))}
              </div>

              {keypadError && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-red-200 bg-red-950/50 border border-red-800 rounded-xl px-4 py-3">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{keypadError}</span>
                </div>
              )}

              {keypadUnlocked ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-2.5 text-sm text-emerald-100 bg-emerald-950/50 border border-emerald-700 rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p>{hotspot.keypadSuccessText}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onUnlockChapter();
                    }}
                    className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
                  >
                    <span>
                      {isFinalChapter ? '교문 밖으로 탈출하기' : '다음 구역으로 이동'}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto pt-1">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => handleKeypadPress(digit)}
                      className="min-h-[52px] rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.97] border border-slate-700 text-slate-100 font-mono-num text-xl font-bold transition-all"
                    >
                      {digit}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleKeypadBackspace}
                    aria-label="한 자리 지우기"
                    className="min-h-[52px] rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center justify-center transition-colors"
                  >
                    <Delete className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleKeypadPress('0')}
                    className="min-h-[52px] rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.97] border border-slate-700 text-slate-100 font-mono-num text-xl font-bold transition-all"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handleKeypadSubmit}
                    className="min-h-[52px] rounded-xl bg-red-700 hover:bg-red-600 active:scale-[0.97] text-white font-bold text-sm flex items-center justify-center gap-1 transition-all"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>해제</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

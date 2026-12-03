import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  HelpCircle,
  Lock,
  RefreshCw,
  RotateCw,
  Send,
  XCircle,
} from 'lucide-react';
import { isConversionAnswerCorrect } from '../data/conversionQuestions';
import { AksaraGlyph } from './AksaraGlyph';

// === 1. GAME CARD QUESTION (Identifikasi & Analisis Terverifikasi) ===
export function GameCardQuestion({ question, lockedAnswer, onLockAnswer }) {
  const [analysisChoice, setAnalysisChoice] = useState(lockedAnswer?.analysisChoice || '');
  const [readingInput, setReadingInput] = useState(lockedAnswer?.readingInput || '');
  const isFlipped = Boolean(lockedAnswer);

  const canSubmit = Boolean(analysisChoice) && Boolean(readingInput.trim());

  const handleCheckAndFlip = (e) => {
    e.preventDefault();
    if (isFlipped || !canSubmit) return;
    const analysisOk = analysisChoice === question.correctAnalysis;
    const readingOk = isConversionAnswerCorrect(readingInput, question.acceptedReadings);
    onLockAnswer({
      analysisChoice,
      readingInput: readingInput.trim(),
      analysisOk,
      readingOk,
      isCorrect: analysisOk && readingOk,
    });
  };

  return (
    <div className="space-y-5">
      <div className="text-center space-y-1">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold">
          Game Card · Identifikasi & Analisis
        </span>
        <p className="font-display font-semibold text-base sm:text-lg text-[#35251E] pt-1">
          {question.question}
        </p>
      </div>

      <div
        className={`rounded-2xl border-2 transition-all p-5 sm:p-8 ${
          isFlipped
            ? 'bg-[#35251E] text-[#F8F2E8] border-[#B18A58]'
            : 'bg-[#F8F2E8] text-[#35251E] border-[#DECBB0]'
        }`}
      >
        {!isFlipped ? (
          <form onSubmit={handleCheckAndFlip} className="space-y-5">
            <div className="text-center space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#674634] font-semibold">
                Sisi Depan — Analisis Karakter
              </p>
              <div className="inline-flex items-center justify-center rounded-2xl bg-[#FFFBF4] border border-[#DECBB0] px-8 sm:px-10 py-4">
                <AksaraGlyph
                  character={question.character}
                  slug={question.slug || ''}
                  categorySlug={question.category_slug || ''}
                  title="Karakter Game Card"
                  size="lg"
                  className="text-[#35251E]"
                />
              </div>
            </div>

            {/* Bagian 1: Analisis Sifat / Posisi / Fungsi */}
            <div className="space-y-2 text-left">
              <p className="text-xs sm:text-sm font-semibold text-[#35251E]">
                1. {question.analysisPrompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {question.analysisOptions.map((opt) => {
                  const selected = analysisChoice === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnalysisChoice(opt)}
                      className={`text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] ring-2 ring-[#B18A58]'
                          : 'bg-[#FFFBF4] text-[#35251E] border-[#DECBB0] hover:border-[#B18A58]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bagian 2: Identifikasi Bacaan / Nama */}
            <div className="space-y-1.5 text-left">
              <label
                htmlFor={`gc-reading-${question.id}`}
                className="block text-xs sm:text-sm font-semibold text-[#35251E]"
              >
                2. Identifikasi nama atau bunyi bacaannya:
              </label>
              <input
                id={`gc-reading-${question.id}`}
                type="text"
                value={readingInput}
                onChange={(e) => setReadingInput(e.target.value)}
                placeholder="Ketik jawaban singkat (contoh: ha, ki, wulu, k-ha, 4)..."
                className="w-full px-4 py-3 rounded-xl bg-[#FFFBF4] border border-[#B18A58]/60 text-sm font-semibold text-[#35251E] placeholder:text-[#674634]/55 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
              />
            </div>

            <div className="pt-1 text-center">
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <RotateCw className="w-4 h-4 text-[#B18A58]" />
                <span>Balik Kartu & Cek Analisis</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#B18A58] font-semibold">
              <Eye className="w-4 h-4" />
              <span>Sisi Belakang — Hasil Analisis Kartu</span>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold ${
                lockedAnswer.isCorrect
                  ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-200'
                  : 'bg-rose-500/20 border border-rose-400 text-rose-200'
              }`}
            >
              {lockedAnswer.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Identifikasi & Analisis Tepat!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" />
                  <span>Masih Ada Analisis yang Kurang Tepat</span>
                </>
              )}
            </div>

            <div className="rounded-xl bg-[#674634]/45 border border-[#B18A58]/40 px-4 py-4 max-w-md mx-auto space-y-1">
              <p className="text-xs text-[#E8D9BE]/80">{question.title}</p>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#F8F2E8]">
                “{question.latin_reading}”
              </p>
              {question.example && (
                <p className="text-xs text-[#E8D9BE]/85 pt-1">
                  Contoh: <span className="aksara-jawa text-base">{question.example}</span>
                </p>
              )}
            </div>

            {/* Rincian Evaluasi Otomatis */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left max-w-xl mx-auto text-xs">
              <div
                className={`rounded-xl p-3 border ${
                  lockedAnswer.analysisOk
                    ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-100'
                    : 'bg-rose-950/50 border-rose-500/50 text-rose-100'
                }`}
              >
                <span className="block opacity-80 mb-0.5">1. Analisis Kartu:</span>
                <strong className="block">{lockedAnswer.analysisChoice}</strong>
                {!lockedAnswer.analysisOk && (
                  <span className="block mt-1 text-[#E8D9BE]">
                    Seharusnya: {question.correctAnalysis}
                  </span>
                )}
              </div>

              <div
                className={`rounded-xl p-3 border ${
                  lockedAnswer.readingOk
                    ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-100'
                    : 'bg-rose-950/50 border-rose-500/50 text-rose-100'
                }`}
              >
                <span className="block opacity-80 mb-0.5">2. Identifikasi Bacaan:</span>
                <strong className="block">“{lockedAnswer.readingInput}”</strong>
                {!lockedAnswer.readingOk && (
                  <span className="block mt-1 text-[#E8D9BE]">
                    Kunci: {question.latin_reading}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E8D9BE]/90 max-w-lg mx-auto leading-relaxed">
              {question.explanation}
            </p>

            <div className="pt-1 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B18A58]/25 border border-[#B18A58] text-xs font-semibold text-[#F8F2E8]">
              <Lock className="w-3.5 h-3.5 text-[#B18A58]" />
              <span>Jawaban Game Card terkunci otomatis</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// === 2. CONVERSION QUESTION (Aksara Jawa -> Latin) ===
export function ConversionQuestion({ question, lockedAnswer, onLockAnswer }) {
  const [text, setText] = useState(lockedAnswer || '');
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (lockedAnswer || !text.trim()) return;
    onLockAnswer(text.trim());
  };

  return (
    <div className="space-y-5">
      <div className="text-center space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold">
          Konversi Aksara Jawa → Latin
        </span>
        <p className="font-display font-semibold text-base sm:text-lg text-[#35251E]">
          {question.question}
        </p>

        <div className="my-3 inline-flex items-center justify-center rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] px-8 sm:px-12 py-6">
          <span
            className="aksara-jawa text-4xl sm:text-5xl leading-[1.9] text-[#35251E] tracking-wide"
            aria-label={`Aksara Jawa untuk dikonversi: ${question.character}`}
          >
            {question.character}
          </span>
        </div>
      </div>

      {question.hint && !lockedAnswer && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#674634] hover:text-[#35251E] cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#B18A58]" />
            <span>{showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}</span>
          </button>
          {showHint && (
            <p className="mt-2 text-xs text-[#674634] bg-[#F8F2E8] border border-[#DECBB0] rounded-xl px-4 py-2 max-w-md mx-auto">
              {question.hint}
            </p>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
        <div>
          <label htmlFor={`conv-input-${question.id}`} className="sr-only">
            Ketik hasil konversi Latin
          </label>
          <input
            id={`conv-input-${question.id}`}
            type="text"
            disabled={Boolean(lockedAnswer)}
            value={lockedAnswer || text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ketik bacaan Latin di sini (contoh: buku)..."
            className="w-full px-4 py-3.5 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/60 text-center font-display font-semibold text-base text-[#35251E] placeholder:text-[#674634]/55 focus:outline-none focus:ring-2 focus:ring-[#B18A58] disabled:opacity-80"
          />
        </div>

        {!lockedAnswer ? (
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4 text-[#B18A58]" />
            <span>Kunci Jawaban Konversi</span>
          </button>
        ) : (
          <div className="rounded-xl bg-[#35251E] text-[#F8F2E8] px-4 py-2.5 text-center text-xs font-semibold inline-flex w-full items-center justify-center gap-2">
            <Lock className="w-3.5 h-3.5 text-[#B18A58]" />
            <span>Jawaban terkunci: “{lockedAnswer}”</span>
          </div>
        )}
      </form>
    </div>
  );
}

// === 3. LINE-DRAWING MATCHING QUESTION (Menjodohkan - Tarik Garis) ===
const LINE_COLORS = ['#35251E', '#B18A58', '#674634', '#8C5E3C'];

export function LineMatchingQuestion({ question, lockedAnswer, onLockAnswer }) {
  const boardRef = useRef(null);
  const leftDotRefs = useRef({});
  const rightDotRefs = useRef({});

  const [connections, setConnections] = useState(() => lockedAnswer || {});
  const [activeLeftId, setActiveLeftId] = useState(null);
  const [dragLine, setDragLine] = useState(null);
  const [lineCoords, setLineCoords] = useState([]);
  const activeConnections = lockedAnswer || connections;

  const computeLines = useCallback(() => {
    const boardEl = boardRef.current;
    if (!boardEl) return;
    const boardRect = boardEl.getBoundingClientRect();

    const next = [];
    Object.entries(activeConnections).forEach(([leftId, rightId], idx) => {
      const lEl = leftDotRefs.current[leftId];
      const rEl = rightDotRefs.current[rightId];
      if (!lEl || !rEl) return;
      const lr = lEl.getBoundingClientRect();
      const rr = rEl.getBoundingClientRect();
      next.push({
        leftId,
        rightId,
        x1: lr.left + lr.width / 2 - boardRect.left,
        y1: lr.top + lr.height / 2 - boardRect.top,
        x2: rr.left + rr.width / 2 - boardRect.left,
        y2: rr.top + rr.height / 2 - boardRect.top,
        color: LINE_COLORS[idx % LINE_COLORS.length],
      });
    });
    setLineCoords(next);
  }, [activeConnections]);

  useLayoutEffect(() => {
    computeLines();
    const onResize = () => computeLines();
    window.addEventListener('resize', onResize);
    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && boardRef.current) {
      observer = new ResizeObserver(() => computeLines());
      observer.observe(boardRef.current);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [computeLines, question.leftItems, question.rightItems]);

  const connectPair = useCallback(
    (leftId, rightId) => {
      if (lockedAnswer) return;
      setConnections((prev) => {
        const next = { ...prev };
        for (const [k, v] of Object.entries(next)) {
          if (String(v) === String(rightId)) {
            delete next[k];
          }
        }
        next[String(leftId)] = String(rightId);
        return next;
      });
      setActiveLeftId(null);
    },
    [lockedAnswer]
  );

  const startDragFromLeft = (leftId, e) => {
    if (lockedAnswer) return;
    setActiveLeftId(String(leftId));
    const boardEl = boardRef.current;
    const dotEl = leftDotRefs.current[String(leftId)];
    if (!boardEl || !dotEl) return;
    const br = boardEl.getBoundingClientRect();
    const dr = dotEl.getBoundingClientRect();
    const x1 = dr.left + dr.width / 2 - br.left;
    const y1 = dr.top + dr.height / 2 - br.top;
    setDragLine({
      leftId: String(leftId),
      x1,
      y1,
      x2: e.clientX - br.left,
      y2: e.clientY - br.top,
    });
  };

  useEffect(() => {
    if (!dragLine) return;

    const onPointerMove = (e) => {
      const boardEl = boardRef.current;
      if (!boardEl) return;
      const br = boardEl.getBoundingClientRect();
      setDragLine((prev) =>
        prev
          ? {
              ...prev,
              x2: e.clientX - br.left,
              y2: e.clientY - br.top,
            }
          : null
      );
    };

    const onPointerUp = (e) => {
      const elUnder = document.elementFromPoint(e.clientX, e.clientY);
      const rightTarget = elUnder?.closest?.('[data-match-right-id]');
      if (rightTarget) {
        const rightId = rightTarget.getAttribute('data-match-right-id');
        if (rightId) {
          connectPair(dragLine.leftId, rightId);
        }
      }
      setDragLine(null);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [dragLine, connectPair]);

  const totalPairs = question.leftItems.length;
  const connectedCount = Object.keys(activeConnections).length;
  const allConnected = connectedCount === totalPairs;
  const isLocked = Boolean(lockedAnswer);

  const buildBezier = (x1, y1, x2, y2) => {
    const dx = Math.max(24, Math.abs(x2 - x1) * 0.45);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold">
          Menjodohkan · Tarik Garis
        </span>
        <p className="font-display font-semibold text-base sm:text-lg text-[#35251E]">
          {question.question}
        </p>
        <p className="text-xs text-[#674634]">
          Ketuk aksara di kiri lalu ketuk bacaan di kanan (atau tarik garis antar titik).
        </p>
      </div>

      {/* Papan Menjodohkan: proporsi 40% / 60% di mobile agar teks Latin lega */}
      <div ref={boardRef} className="relative select-none py-2 px-1">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
          aria-hidden="true"
        >
          {lineCoords.map((line) => (
            <path
              key={`${line.leftId}-${line.rightId}`}
              d={buildBezier(line.x1, line.y1, line.x2, line.y2)}
              fill="none"
              stroke={line.color}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}
          {dragLine && (
            <path
              d={buildBezier(dragLine.x1, dragLine.y1, dragLine.x2, dragLine.y2)}
              fill="none"
              stroke="#B18A58"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          )}
        </svg>

        <div className="grid grid-cols-[88px_minmax(0,156px)] sm:grid-cols-[160px_190px] justify-center gap-14 sm:gap-24 items-stretch relative z-20">
          {/* Kolom Kiri: Aksara */}
          <div className="flex flex-col justify-between gap-3">
            {question.leftItems.map((item) => {
              const idStr = String(item.id);
              const isSelected = activeLeftId === idStr;
              const isConnected = Boolean(activeConnections[idStr]);

              return (
                <div
                  key={idStr}
                  onPointerDown={(e) => startDragFromLeft(idStr, e)}
                  onClick={() => !isLocked && setActiveLeftId(idStr)}
                  role="button"
                  tabIndex={isLocked ? -1 : 0}
                  onKeyDown={(e) => {
                    if (!isLocked && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setActiveLeftId(idStr);
                    }
                  }}
                  className={`relative rounded-xl border px-1.5 py-2 sm:px-3 sm:py-2.5 min-h-[70px] sm:min-h-[76px] flex items-center justify-center transition-all touch-none ${
                    isLocked
                      ? 'bg-[#F8F2E8] border-[#DECBB0] cursor-default'
                      : isSelected
                      ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] ring-2 ring-[#B18A58] cursor-grab'
                      : isConnected
                      ? 'bg-[#FFFDF8] border-[#B18A58] cursor-grab'
                      : 'bg-[#FFFBF4] border-[#DECBB0] hover:border-[#B18A58] cursor-grab'
                  }`}
                >
                  <div className="rounded-lg bg-[#F8F2E8] p-0.5 text-[#35251E]">
                    <AksaraGlyph
                      character={item.displayChar}
                      slug={item.slug || ''}
                      categorySlug={item.category_slug || ''}
                      title={item.title}
                      size="sm"
                    />
                  </div>

                  {/* Anchor Dot Kanan (di tepi luar kartu) */}
                  <span
                    ref={(el) => {
                      leftDotRefs.current[idStr] = el;
                    }}
                    className={`absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 shadow-xs transition-colors ${
                      isConnected || isSelected
                        ? 'bg-[#B18A58] border-[#35251E]'
                        : 'bg-[#FFFBF4] border-[#B18A58]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Kolom Kanan: Bacaan Latin (tanpa truncate, membungkus rapi) */}
          <div className="flex flex-col justify-between gap-3">
            {question.rightItems.map((item) => {
              const idStr = String(item.id);
              const isConnected = Object.values(activeConnections).some(
                (v) => String(v) === idStr
              );

              return (
                <div
                  key={idStr}
                  data-match-right-id={idStr}
                  onClick={() => {
                    if (!isLocked && activeLeftId) {
                      connectPair(activeLeftId, idStr);
                    }
                  }}
                  role="button"
                  tabIndex={isLocked ? -1 : 0}
                  onKeyDown={(e) => {
                    if (!isLocked && activeLeftId && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      connectPair(activeLeftId, idStr);
                    }
                  }}
                  className={`relative rounded-xl border pl-4 pr-2.5 sm:pl-5 sm:pr-4 py-2.5 min-h-[70px] sm:min-h-[76px] flex items-center transition-all ${
                    isLocked
                      ? 'bg-[#F8F2E8] border-[#DECBB0] cursor-default'
                      : activeLeftId
                      ? 'bg-[#FFFBF4] border-[#B18A58] hover:bg-[#E8D9BE]/60 cursor-pointer'
                      : isConnected
                      ? 'bg-[#FFFDF8] border-[#B18A58]'
                      : 'bg-[#FFFBF4] border-[#DECBB0]'
                  }`}
                >
                  {/* Anchor Dot Kiri (di tepi luar kartu) */}
                  <span
                    ref={(el) => {
                      rightDotRefs.current[idStr] = el;
                    }}
                    className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 shadow-xs transition-colors ${
                      isConnected
                        ? 'bg-[#B18A58] border-[#35251E]'
                        : 'bg-[#FFFBF4] border-[#B18A58]'
                    }`}
                  />

                  <div className="min-w-0 flex-1 text-left">
                    <span className="font-display font-bold text-xs sm:text-base leading-snug text-[#35251E] block break-words">
                      {item.latin_reading}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kontrol Reset & Kunci Pasangan */}
      {!isLocked ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={connectedCount === 0}
            onClick={() => {
              setConnections({});
              setActiveLeftId(null);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DECBB0] bg-[#FFFBF4] text-xs font-semibold text-[#674634] hover:text-[#35251E] disabled:opacity-45 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Garis</span>
          </button>

          <button
            type="button"
            disabled={!allConnected}
            onClick={() => onLockAnswer(connections)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-xs sm:text-sm font-semibold hover:bg-[#674634] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            <Lock className="w-3.5 h-3.5 text-[#B18A58]" />
            <span>Kunci Pasangan ({connectedCount}/{totalPairs})</span>
          </button>
        </div>
      ) : (
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#35251E] text-[#F8F2E8] text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#B18A58]" />
            <span>Keempat pasangan telah dikunci</span>
          </span>
        </div>
      )}
    </div>
  );
}

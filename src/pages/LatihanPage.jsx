import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';

const MODES = [
  {
    id: 'tebak-aksara',
    label: 'Tebak Aksara',
    desc: 'Kenali bunyi atau nama dari karakter Aksara Jawa yang ditampilkan.',
  },
  {
    id: 'tebak-tulisan',
    label: 'Tebak Tulisan',
    desc: 'Pilih karakter Aksara Jawa yang tepat untuk bacaan Latin yang diminta.',
  },
  {
    id: 'cocokkan-aksara',
    label: 'Cocokkan Aksara',
    desc: 'Pasangkan kartu Aksara Jawa dengan nama atau cara bacanya.',
  },
];

function seededShuffle(arr, seed) {
  const copy = [...arr];
  let s = seed + 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDisplayChar(material) {
  if (material.category_slug === 'sandhangan' && material.contextChar) {
    return material.contextChar;
  }
  return material.character;
}

export function LatihanPage() {
  const { categories, materials } = useLearning();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('kategori') || 'semua';
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [mode, setMode] = useState('tebak-aksara');
  const [roundSeed, setRoundSeed] = useState(1);

  // Stats
  const [streak, setStreak] = useState(0);
  const [totalDone, setTotalDone] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);

  // Single-choice answer state
  const [selectedOptionId, setSelectedOptionId] = useState(null);

  // Matching board state
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(null);

  const pool = useMemo(() => {
    if (selectedCat === 'semua') return materials;
    const cat = categories.find((c) => c.slug === selectedCat);
    if (!cat) return materials;
    return materials.filter((m) => Number(m.category_id) === Number(cat.id));
  }, [categories, materials, selectedCat]);

  const round = useMemo(() => {
    if (pool.length < 4 || mode === 'cocokkan-aksara') return null;
    const shuffled = seededShuffle(pool, roundSeed);
    const target = shuffled[0];
    const distractors = shuffled.slice(1, 4);
    const options = seededShuffle([target, ...distractors], roundSeed + 7);
    return { target, options };
  }, [pool, mode, roundSeed]);

  const matchBoard = useMemo(() => {
    if (pool.length < 4 || mode !== 'cocokkan-aksara') {
      return { leftItems: [], rightItems: [] };
    }
    const count = Math.min(5, pool.length);
    const picked = seededShuffle(pool, roundSeed).slice(0, count);
    return {
      leftItems: seededShuffle(picked, roundSeed + 3),
      rightItems: seededShuffle(picked, roundSeed + 11),
    };
  }, [pool, mode, roundSeed]);

  const resetRoundState = () => {
    setRoundSeed((s) => s + 1);
    setSelectedOptionId(null);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongFlash(null);
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    resetRoundState();
  };

  const handleCategoryChange = (slug) => {
    setSelectedCat(slug);
    if (slug === 'semua') {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: slug });
    }
    resetRoundState();
  };

  const handleChoiceAnswer = (option) => {
    if (selectedOptionId !== null || !round) return;
    setSelectedOptionId(option.id);
    setTotalDone((n) => n + 1);
    if (option.id === round.target.id) {
      setTotalCorrect((n) => n + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const handleMatchRight = (rightItem) => {
    if (!selectedLeft || matchedIds.includes(rightItem.id)) return;
    setTotalDone((n) => n + 1);
    if (selectedLeft.id === rightItem.id) {
      const nextMatched = [...matchedIds, rightItem.id];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setTotalCorrect((n) => n + 1);
      setStreak((s) => s + 1);
      setWrongFlash(null);
    } else {
      setStreak(0);
      setWrongFlash({ leftId: selectedLeft.id, rightId: rightItem.id });
      setTimeout(() => setWrongFlash(null), 700);
    }
  };

  const isChoiceCorrect = round && selectedOptionId === round.target.id;
  const allMatched =
    mode === 'cocokkan-aksara' &&
    matchBoard.leftItems.length > 0 &&
    matchedIds.length === matchBoard.leftItems.length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Header Latihan */}
      <div className="manuscript-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58] mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Ruang Latihan Interaktif</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              Asah Pemahaman Aksara Jawa
            </h1>
            <p className="text-sm text-[#674634] mt-1">
              Latih ingatanmu secara santai dengan umpan balik langsung dan pembahasan setiap soal.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] px-3.5 py-2 text-center">
              <span className="text-[11px] text-[#674634] block">Akurasi</span>
              <span className="font-display font-bold text-base text-[#35251E]">
                {totalDone > 0 ? Math.round((totalCorrect / totalDone) * 100) : 0}%
              </span>
            </div>
            <div className="rounded-xl bg-[#35251E] text-[#F8F2E8] px-3.5 py-2 text-center">
              <span className="text-[11px] text-[#E8D9BE]/80 block">Beruntun</span>
              <span className="font-display font-bold text-base inline-flex items-center gap-1">
                <Flame className="w-4 h-4 text-[#B18A58]" />
                {streak}
              </span>
            </div>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] shadow-sm'
                    : 'bg-[#F8F2E8] text-[#35251E] border-[#DECBB0] hover:border-[#B18A58]'
                }`}
              >
                <span className="font-display font-semibold text-sm block">{m.label}</span>
                <span
                  className={`text-xs mt-0.5 block leading-relaxed ${
                    active ? 'text-[#E8D9BE]/85' : 'text-[#674634]'
                  }`}
                >
                  {m.desc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Kategori */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#674634] mr-1">Kategori:</span>
          <button
            type="button"
            onClick={() => handleCategoryChange('semua')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedCat === 'semua'
                ? 'bg-[#B18A58] text-[#FFFBF4]'
                : 'bg-[#E8D9BE]/60 text-[#674634] hover:bg-[#E8D9BE]'
            }`}
          >
            Semua Materi
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCat === cat.slug
                  ? 'bg-[#B18A58] text-[#FFFBF4]'
                  : 'bg-[#E8D9BE]/60 text-[#674634] hover:bg-[#E8D9BE]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Area Latihan: Mode 1 & Mode 2 */}
      {mode !== 'cocokkan-aksara' && round && (
        <ManuscriptFrame className="p-6 sm:p-8">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex flex-col items-center text-center gap-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold">
                {mode === 'tebak-aksara'
                  ? 'Tebak Aksara — Apa bunyi/nama karakter ini?'
                  : 'Tebak Tulisan — Pilih aksara yang sesuai'}
              </span>

              {mode === 'tebak-aksara' ? (
                <div className="my-2 inline-flex items-center justify-center rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] px-10 py-6">
                  <AksaraGlyph
                    character={getDisplayChar(round.target)}
                    slug={round.target.slug}
                    categorySlug={round.target.category_slug}
                    title="Soal Tebak Aksara"
                    size="lg"
                    className="text-[#35251E]"
                  />
                </div>
              ) : (
                <div className="my-2 w-full rounded-2xl bg-[#35251E] text-[#F8F2E8] px-8 py-6">
                  <p className="text-xs uppercase tracking-widest text-[#B18A58] mb-1">
                    {round.target.title}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold">
                    “{round.target.latin_reading}”
                  </p>
                </div>
              )}
            </div>

            {/* Pilihan Jawaban */}
            <div
              className={`grid gap-3.5 ${
                mode === 'tebak-tulisan' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {round.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isAnswer = opt.id === round.target.id;
                const answered = selectedOptionId !== null;

                let cardStyle =
                  'bg-[#FFFBF4] border-[#DECBB0] hover:border-[#B18A58] text-[#35251E]';
                if (answered) {
                  if (isAnswer) {
                    cardStyle =
                      'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-500';
                  } else if (isSelected) {
                    cardStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                  } else {
                    cardStyle = 'bg-[#F8F2E8]/60 border-[#DECBB0] opacity-65';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => handleChoiceAnswer(opt)}
                    className={`rounded-xl border p-4 transition-all flex items-center justify-center min-h-[76px] ${
                      !answered ? 'cursor-pointer' : 'cursor-default'
                    } ${cardStyle}`}
                  >
                    {mode === 'tebak-aksara' ? (
                      <div className="text-center">
                        <span className="font-display font-bold text-base block">
                          {opt.latin_reading}
                        </span>
                        <span className="text-xs opacity-80">{opt.title}</span>
                      </div>
                    ) : (
                      <AksaraGlyph
                        character={getDisplayChar(opt)}
                        slug={opt.slug}
                        categorySlug={opt.category_slug}
                        title={opt.title}
                        size="md"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Benar/Salah & Pembahasan */}
            {selectedOptionId !== null && (
              <div
                className={`rounded-xl border p-5 space-y-3 ${
                  isChoiceCorrect
                    ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50/90 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2 font-display font-bold text-base">
                  {isChoiceCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                      <span>Tepat sekali! Jawaban kamu benar.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-700" />
                      <span>
                        Kurang tepat. Jawaban yang benar adalah{' '}
                        <strong>
                          {round.target.title} ({round.target.latin_reading})
                        </strong>
                        .
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm leading-relaxed opacity-90">{round.target.content}</p>
                <p className="text-xs font-medium opacity-80">
                  Contoh penggunaan:{' '}
                  <span className="aksara-jawa text-base">{round.target.example}</span>
                </p>

                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={resetRoundState}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors cursor-pointer"
                  >
                    <span>Soal Berikutnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </ManuscriptFrame>
      )}

      {/* Area Latihan: Mode 3 (Cocokkan Aksara) */}
      {mode === 'cocokkan-aksara' && (
        <ManuscriptFrame className="p-6 sm:p-8">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg text-[#35251E]">
                  Cocokkan Aksara dengan Bunyinya
                </h2>
                <p className="text-xs sm:text-sm text-[#674634]">
                  Klik satu karakter di kolom kiri, lalu klik nama/bacaan pasangannya di kolom
                  kanan.
                </p>
              </div>
              <button
                type="button"
                onClick={resetRoundState}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8F2E8] border border-[#B18A58] text-xs sm:text-sm font-semibold text-[#35251E] hover:bg-[#E8D9BE]/70 cursor-pointer self-start"
              >
                <RefreshCw className="w-4 h-4 text-[#B18A58]" />
                <span>Acak Ulang</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Kolom Kiri: Aksara */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#674634] block">
                  1. Pilih Aksara Jawa
                </span>
                <div className="grid grid-cols-1 gap-2.5">
                  {matchBoard.leftItems.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedLeft?.id === item.id;
                    const isWrong = wrongFlash?.leftId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedLeft(item)}
                        className={`rounded-xl border px-4 py-2.5 flex items-center justify-between transition-all ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900 opacity-75 cursor-default'
                            : isWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : isSelected
                            ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] shadow-sm cursor-pointer'
                            : 'bg-[#FFFBF4] border-[#DECBB0] hover:border-[#B18A58] text-[#35251E] cursor-pointer'
                        }`}
                      >
                        <div className="rounded-lg bg-[#F8F2E8] p-1 text-[#35251E]">
                          <AksaraGlyph
                            character={getDisplayChar(item)}
                            slug={item.slug}
                            categorySlug={item.category_slug}
                            title="Karakter cocokkan"
                            size="sm"
                          />
                        </div>
                        <span className="text-xs font-semibold">
                          {isMatched ? 'Cocok ✓' : isSelected ? 'Dipilih' : 'Pilih'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Kolom Kanan: Latin / Nama */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#674634] block">
                  2. Cocokkan Bunyi / Nama
                </span>
                <div className="grid grid-cols-1 gap-2.5">
                  {matchBoard.rightItems.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isWrong = wrongFlash?.rightId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched || !selectedLeft}
                        onClick={() => handleMatchRight(item)}
                        className={`rounded-xl border px-4 py-4 flex items-center justify-between text-left transition-all min-h-[74px] ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950 cursor-default'
                            : isWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-950'
                            : selectedLeft
                            ? 'bg-[#FFFBF4] border-[#B18A58]/70 hover:bg-[#E8D9BE]/60 text-[#35251E] cursor-pointer'
                            : 'bg-[#F8F2E8]/70 border-[#DECBB0] text-[#674634] cursor-not-allowed'
                        }`}
                      >
                        <div>
                          <span className="font-display font-bold text-base block">
                            {item.latin_reading}
                          </span>
                          <span className="text-xs opacity-80">{item.title}</span>
                        </div>
                        {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {allMatched && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-emerald-950">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <div>
                    <p className="font-display font-bold text-base">
                      Luar biasa! Semua pasangan berhasil dicocokkan.
                    </p>
                    <p className="text-xs sm:text-sm opacity-90">
                      Lanjutkan dengan putaran baru untuk memperkuat hafalanmu.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetRoundState}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] cursor-pointer shrink-0"
                >
                  <span>Putaran Baru</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </ManuscriptFrame>
      )}
    </div>
  );
}

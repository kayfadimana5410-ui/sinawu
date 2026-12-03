import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  GitCompareArrows,
  LineChart,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { GununganDivider, ManuscriptFrame } from '../components/Ornaments';

function getPredicate(score) {
  if (score >= 90) return { label: 'Istimewa (Pinunjul)', note: 'Penguasaan Aksara Jawamu sangat mantap!' };
  if (score >= 75) return { label: 'Baik (Prigel)', note: 'Pemahamanmu sudah sangat baik, pertahankan!' };
  if (score >= 60) return { label: 'Cukup (Madya)', note: 'Terus berlatih di Ruang Latihan agar makin lancar.' };
  return { label: 'Perlu Latihan (Sinau Maneh)', note: 'Yuk buka kembali Pustaka Aksara dan coba lagi!' };
}

function getOptionText(item, letter) {
  if (!letter) return '-';
  const map = {
    A: item.option_a,
    B: item.option_b,
    C: item.option_c,
    D: item.option_d,
  };
  return map[letter] ? `${letter}. ${map[letter]}` : letter;
}

const TYPE_LABELS = {
  multiple_choice: 'Pilihan Ganda',
  game_card: 'Game Card',
  flashcard: 'Game Card',
  conversion: 'Konversi Jawa → Latin',
  matching: 'Menjodohkan (Tarik Garis)',
};

export function HasilKuisPage() {
  const location = useLocation();

  const payload = useMemo(() => {
    if (location.state) return location.state;
    try {
      const saved = sessionStorage.getItem('sinawu_last_quiz_result');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }, [location.state]);

  if (!payload) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <ManuscriptFrame className="p-8 sm:p-10 space-y-4">
          <Award className="w-10 h-10 text-[#B18A58] mx-auto" />
          <h1 className="font-display text-2xl font-bold text-[#35251E]">
            Belum Ada Hasil Kuis Terbaru
          </h1>
          <p className="text-sm text-[#674634]">
            Mulai sesi kuis terlebih dahulu untuk melihat nilai akhir dan pembahasan jawaban.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/kuis"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold"
            >
              Mulai Kuis
            </Link>
            <Link
              to="/progress"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#B18A58] text-[#35251E] text-sm font-semibold"
            >
              Lihat Riwayat Progress
            </Link>
          </div>
        </ManuscriptFrame>
      </div>
    );
  }

  const { score, correctCount, wrongCount, totalQuestions, categoryName, reviewItems } = payload;
  const predicate = getPredicate(score);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Ringkasan Nilai Akhir */}
      <ManuscriptFrame className="p-6 sm:p-10">
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-xs font-semibold uppercase tracking-[0.18em] text-[#674634]">
            <Award className="w-4 h-4 text-[#B18A58]" />
            <span>Hasil Kuis · {categoryName}</span>
          </div>

          <div className="w-32 h-32 mx-auto rounded-full bg-[#35251E] text-[#F8F2E8] border-4 border-[#B18A58] flex flex-col items-center justify-center shadow-lg">
            <span className="text-[11px] uppercase tracking-wider text-[#E8D9BE]/80">Nilai Akhir</span>
            <span className="font-display font-extrabold text-4xl">{score}</span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              {predicate.label}
            </h1>
            <p className="text-sm sm:text-base text-[#674634] mt-1">{predicate.note}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-4">
              <span className="text-xs text-[#674634] block">Total Soal</span>
              <span className="font-display font-bold text-xl text-[#35251E]">
                {totalQuestions}
              </span>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <span className="text-xs text-emerald-800 block">Jawaban Benar</span>
              <span className="font-display font-bold text-xl text-emerald-900">
                {correctCount}
              </span>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
              <span className="text-xs text-rose-800 block">Jawaban Salah</span>
              <span className="font-display font-bold text-xl text-rose-900">
                {wrongCount}
              </span>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/kuis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </Link>
            <Link
              to="/latihan"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFBF4] border border-[#B18A58] text-[#35251E] text-sm font-semibold hover:bg-[#E8D9BE]/60 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#B18A58]" />
              <span>Ruang Latihan</span>
            </Link>
            <Link
              to="/progress"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#674634] hover:text-[#35251E] text-sm font-semibold hover:bg-[#E8D9BE]/45 transition-colors"
            >
              <LineChart className="w-4 h-4" />
              <span>Progress Belajar</span>
            </Link>
          </div>
        </div>
      </ManuscriptFrame>

      <GununganDivider label="Pembahasan Jawaban" />

      {/* Daftar Pembahasan 10 Soal */}
      <section className="space-y-4" aria-label="Pembahasan jawaban kuis">
        {reviewItems.map((item, idx) => {
          const qType = item.type || 'multiple_choice';
          return (
            <article
              key={item.id || idx}
              className={`manuscript-card rounded-2xl p-5 sm:p-6 border-l-4 ${
                item.isCorrect ? 'border-l-emerald-600' : 'border-l-rose-600'
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3 flex items-center justify-center shrink-0 self-center sm:self-start min-w-[72px] min-h-[72px]">
                  {qType === 'matching' ? (
                    <GitCompareArrows className="w-7 h-7 text-[#35251E]" />
                  ) : qType === 'conversion' ? (
                    <span className="aksara-jawa text-2xl text-[#35251E] px-1">
                      {item.character}
                    </span>
                  ) : item.character ? (
                    <AksaraGlyph
                      character={item.character}
                      slug={item.slug || ''}
                      categorySlug={item.category_slug || ''}
                      title={`Karakter pembahasan ${idx + 1}`}
                      size="sm"
                      className="text-[#35251E]"
                    />
                  ) : (
                    <span className="aksara-jawa text-2xl text-[#35251E] px-1">
                      {item[`option_${item.correct_answer?.toLowerCase()}`] || '?'}
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2.5 min-w-0 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#674634]">
                        Pertanyaan {idx + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#E8D9BE]/70 text-[#35251E] text-[11px] font-medium">
                        {TYPE_LABELS[qType] || 'Pilihan Ganda'}
                      </span>
                    </div>
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Benar
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-xs font-semibold">
                        <XCircle className="w-3.5 h-3.5" />
                        Salah
                      </span>
                    )}
                  </div>

                  <h2 className="font-display font-semibold text-base text-[#35251E]">
                    {item.question}
                  </h2>

                  {qType === 'multiple_choice' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div
                        className={`rounded-lg px-3 py-2 border ${
                          item.isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">Jawabanmu:</span>
                        <strong className="font-semibold">
                          {getOptionText(item, item.userAnswer)}
                        </strong>
                      </div>

                      <div className="rounded-lg px-3 py-2 border bg-emerald-50/70 border-emerald-200 text-emerald-950">
                        <span className="block text-[11px] opacity-80">Kunci Jawaban:</span>
                        <strong className="font-semibold">
                          {getOptionText(item, item.correct_answer)}
                        </strong>
                      </div>
                    </div>
                  )}

                  {qType === 'game_card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div
                        className={`rounded-lg px-3 py-2 border ${
                          item.userAnswer?.analysisOk
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">1. Analisismu:</span>
                        <strong className="font-semibold">
                          {item.userAnswer?.analysisChoice || '-'}
                        </strong>
                        {!item.userAnswer?.analysisOk && (
                          <span className="block text-[11px] mt-0.5">
                            Seharusnya: {item.correctAnalysis}
                          </span>
                        )}
                      </div>
                      <div
                        className={`rounded-lg px-3 py-2 border ${
                          item.userAnswer?.readingOk
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">2. Bacaanmu:</span>
                        <strong className="font-semibold">
                          “{item.userAnswer?.readingInput || '-'}”
                        </strong>
                        {!item.userAnswer?.readingOk && (
                          <span className="block text-[11px] mt-0.5">
                            Kunci: {item.title} — “{item.latin_reading}”
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {qType === 'flashcard' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div
                        className={`rounded-lg px-3 py-2 border ${
                          item.isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">Jawabanmu:</span>
                        <strong className="font-semibold">
                          {item.userAnswer === 'remembered' ? 'Iya, Betul' : 'Tidak, Salah'}
                        </strong>
                      </div>
                      <div className="rounded-lg px-3 py-2 border bg-emerald-50/70 border-emerald-200 text-emerald-950">
                        <span className="block text-[11px] opacity-80">Isi Kartu:</span>
                        <strong className="font-semibold">
                          {item.title} — “{item.latin_reading}”
                        </strong>
                      </div>
                    </div>
                  )}

                  {qType === 'conversion' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div
                        className={`rounded-lg px-3 py-2 border ${
                          item.isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">Konversimu:</span>
                        <strong className="font-semibold">“{item.userAnswer || '-'}”</strong>
                      </div>
                      <div className="rounded-lg px-3 py-2 border bg-emerald-50/70 border-emerald-200 text-emerald-950">
                        <span className="block text-[11px] opacity-80">Kunci Jawaban:</span>
                        <strong className="font-semibold">“{item.display_answer}”</strong>
                      </div>
                    </div>
                  )}

                  {qType === 'matching' && Array.isArray(item.pairs) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {item.pairs.map((p) => {
                        const chosenRightId = item.userAnswer?.[String(p.id)];
                        const chosenObj = item.pairs.find(
                          (x) => String(x.id) === String(chosenRightId)
                        );
                        const pairOk = String(chosenRightId) === String(p.id);
                        return (
                          <div
                            key={p.id}
                            className={`rounded-lg px-3 py-2 border flex items-center justify-between gap-2 ${
                              pairOk
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                : 'bg-rose-50 border-rose-200 text-rose-950'
                            }`}
                          >
                            <span className="font-semibold">
                              {p.title} → {chosenObj ? chosenObj.latin_reading : '-'}
                            </span>
                            {!pairOk && (
                              <span className="opacity-85">
                                (seharusnya: {p.latin_reading})
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-[#674634] leading-relaxed bg-[#F8F2E8]/70 rounded-lg px-3.5 py-2.5 border border-[#E8D9BE]">
                    <strong className="text-[#35251E]">Pembahasan:</strong> {item.explanation}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

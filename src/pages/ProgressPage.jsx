import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Cloud,
  FileCheck2,
  LineChart,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';
import { clearLocalQuizHistory } from '../services/api';

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ProgressPage() {
  const {
    categories,
    materials,
    user,
    learnedIds,
    quizHistory,
    syncInfo,
    toggleLearned,
    refreshQuizHistory,
    refreshProgress,
  } = useLearning();

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const totalMaterials = materials.length;
  const completedCount = learnedIds.length;
  const overallPct =
    totalMaterials > 0 ? Math.round((completedCount / totalMaterials) * 100) : 0;

  const learnedMaterials = useMemo(
    () => materials.filter((m) => learnedIds.includes(Number(m.id))),
    [materials, learnedIds]
  );

  const latestQuiz = quizHistory[0] || null;
  const bestQuizScore = useMemo(() => {
    if (quizHistory.length === 0) return null;
    return Math.max(...quizHistory.map((q) => Number(q.score) || 0));
  }, [quizHistory]);

  const handleClearHistory = async () => {
    clearLocalQuizHistory(user?.id || null);
    await refreshQuizHistory();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Ringkasan Utama */}
      <ManuscriptFrame className="p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58]">
              <LineChart className="w-4 h-4" />
              <span>Progress Belajar</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              Perkembangan Belajar Aksara Jawamu
            </h1>
            <p className="text-sm sm:text-base text-[#674634] leading-relaxed">
              Pantau persentase materi yang telah selesai kamu pelajari beserta riwayat nilai kuis
              dari setiap sesi evaluasi.
            </p>

            {/* Progress Bar Utama */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-[#35251E]">Penyelesaian Seluruh Materi</span>
                <span className="text-[#674634]">
                  {completedCount} / {totalMaterials} materi ({overallPct}%)
                </span>
              </div>
              <div className="h-3.5 rounded-full bg-[#E8D9BE] overflow-hidden border border-[#B18A58]/40">
                <div
                  className="h-full bg-gradient-to-r from-[#674634] to-[#B18A58] transition-all duration-500"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>

            {/* Status Sinkronisasi Akun & Database */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              {syncInfo?.progressError || syncInfo?.quizError ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                  <span>
                    Kendala Sinkronisasi:{' '}
                    {syncInfo.progressError || syncInfo.quizError}
                  </span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F2E8] border border-[#DECBB0] text-[#674634]">
                  <Cloud className="w-3.5 h-3.5 text-[#B18A58] shrink-0" />
                  <span>
                    {syncInfo?.mode === 'supabase'
                      ? `Tersinkron Supabase (${user?.email || 'Akun'} · ID ${String(
                          user?.id || ''
                        ).slice(0, 8)})`
                      : 'Penyimpanan Lokal Browser'}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => refreshProgress()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E8D9BE]/70 hover:bg-[#E8D9BE] text-[#35251E] font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Sinkronkan</span>
              </button>
            </div>
          </div>

          {/* Highlight Nilai Terakhir & Terbaik */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#35251E] text-[#F8F2E8] p-5 border border-[#B18A58]/60">
              <span className="text-xs text-[#E8D9BE]/80 block mb-1">Nilai Terakhir</span>
              <span className="font-display font-extrabold text-3xl sm:text-4xl block">
                {latestQuiz ? latestQuiz.score : '—'}
              </span>
              <span className="text-[11px] text-[#B18A58] mt-1 block">
                {latestQuiz ? `${latestQuiz.correct_answers} benar` : 'Belum ada kuis'}
              </span>
            </div>

            <div className="rounded-2xl bg-[#F8F2E8] text-[#35251E] p-5 border border-[#B18A58]">
              <span className="text-xs text-[#674634] block mb-1">Nilai Terbaik</span>
              <span className="font-display font-extrabold text-3xl sm:text-4xl block">
                {bestQuizScore !== null ? bestQuizScore : '—'}
              </span>
              <span className="text-[11px] text-[#674634] mt-1 block">
                Dari {quizHistory.length} sesi kuis
              </span>
            </div>
          </div>
        </div>
      </ManuscriptFrame>

      {/* Progress Per Kategori */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#35251E]">
            Progress per Kategori
          </h2>
          <Link
            to="/pustaka"
            className="text-sm font-semibold text-[#674634] hover:text-[#35251E]"
          >
            Buka Pustaka Aksara →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const catMats = materials.filter((m) => Number(m.category_id) === Number(cat.id));
            const done = catMats.filter((m) => learnedIds.includes(Number(m.id))).length;
            const pct = catMats.length > 0 ? Math.round((done / catMats.length) * 100) : 0;

            return (
              <Link
                key={cat.id}
                to={`/pustaka?kategori=${cat.slug}`}
                className="manuscript-card rounded-2xl p-5 hover:border-[#B18A58] transition-all space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-base text-[#35251E]">{cat.name}</h3>
                  <span className="text-xs font-semibold text-[#B18A58]">{pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#E8D9BE] overflow-hidden">
                  <div
                    className="h-full bg-[#35251E] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs text-[#674634]">
                  {done} dari {catMats.length} materi selesai dipelajari
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Daftar Materi yang Telah Dipelajari */}
        <section className="lg:col-span-6 manuscript-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-[#35251E] inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#B18A58]" />
              <span>Materi Telah Dipelajari ({learnedMaterials.length})</span>
            </h2>
          </div>

          {learnedMaterials.length === 0 ? (
            <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-6 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-[#B18A58] mx-auto" />
              <p className="text-sm text-[#674634]">
                Belum ada materi yang ditandai selesai. Buka salah satu materi di Pustaka Aksara
                lalu klik <strong>"Tandai Selesai Dipelajari"</strong>.
              </p>
              <Link
                to="/pustaka"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#35251E] text-[#F8F2E8] text-xs font-semibold"
              >
                Mulai Belajar
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {learnedMaterials.map((mat) => (
                <li
                  key={mat.id}
                  className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <Link
                    to={`/materi/${mat.id}`}
                    className="flex items-center gap-3 min-w-0 flex-1 group"
                  >
                    <AksaraGlyph
                      character={
                        mat.category_slug === 'sandhangan' && mat.contextChar
                          ? mat.contextChar
                          : mat.character
                      }
                      slug={mat.slug}
                      categorySlug={mat.category_slug}
                      title={mat.title}
                      size="xs"
                      className="text-[#35251E] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-display font-semibold text-sm text-[#35251E] group-hover:underline block truncate">
                        {mat.title}
                      </span>
                      <span className="text-xs text-[#674634] block truncate">
                        Dibaca: {mat.latin_reading}
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleLearned(mat.id)}
                    className="text-xs font-medium text-[#674634] hover:text-rose-700 px-2.5 py-1 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                    title="Batalkan status selesai"
                  >
                    Batalkan
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Riwayat Nilai Kuis */}
        <section className="lg:col-span-6 manuscript-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display font-bold text-lg text-[#35251E] inline-flex items-center gap-2">
              <Award className="w-5 h-5 text-[#B18A58]" />
              <span>Riwayat Nilai Kuis</span>
            </h2>
            {quizHistory.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#674634] hover:text-rose-700 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Lokal</span>
              </button>
            )}
          </div>

          {quizHistory.length === 0 ? (
            <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-6 text-center space-y-3">
              <FileCheck2 className="w-8 h-8 text-[#B18A58] mx-auto" />
              <p className="text-sm text-[#674634]">
                Kamu belum menyelesaikan sesi kuis. Ikuti kuis 10 soal untuk melihat riwayat skormu
                di sini.
              </p>
              <Link
                to="/kuis"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#35251E] text-[#F8F2E8] text-xs font-semibold"
              >
                Ikuti Kuis
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {quizHistory.map((item, index) => (
                <li
                  key={item.id || index}
                  className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-sm text-[#35251E] truncate">
                        {item.category_name || 'Kuis SINAWU'}
                      </span>
                      {index === 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#35251E] text-[#F8F2E8] text-[10px] font-semibold">
                          Terbaru
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#674634] mt-0.5 inline-flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(item.created_at)}</span>
                      <span>·</span>
                      <span>
                        {item.correct_answers} benar / {item.wrong_answers} salah
                      </span>
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-[#35251E] text-[#F8F2E8] flex items-center justify-center font-display font-bold text-base shrink-0 border border-[#B18A58]">
                    {item.score}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  Layers,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { GununganDivider, ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';

const HANACARAKA_PREVIEW = [
  { slug: 'ha', char: 'ꦲ', label: 'Ha' },
  { slug: 'na', char: 'ꦤ', label: 'Na' },
  { slug: 'ca', char: 'ꦕ', label: 'Ca' },
  { slug: 'ra', char: 'ꦫ', label: 'Ra' },
  { slug: 'ka', char: 'ꦏ', label: 'Ka' },
];

const LEARNING_STEPS = [
  {
    step: '01',
    title: 'Pustaka Aksara',
    desc: 'Kenali 6 kategori materi secara bertahap dari Nglegena hingga Murda.',
    icon: BookOpen,
    to: '/pustaka',
  },
  {
    step: '02',
    title: 'Detail Materi',
    desc: 'Pelajari bentuk utuh, cara membaca, fungsi, dan contoh penulisan kata.',
    icon: Layers,
    to: '/materi/1',
  },
  {
    step: '03',
    title: 'Ruang Latihan',
    desc: 'Uji ingatan lewat Tebak Aksara, Tebak Tulisan, dan Cocokkan Aksara.',
    icon: Sparkles,
    to: '/latihan',
  },
  {
    step: '04',
    title: 'Kuis & Progress',
    desc: 'Kerjakan 10 soal acak, tinjau pembahasan, dan pantau perkembanganmu.',
    icon: LineChart,
    to: '/kuis',
  },
];

export function BerandaPage() {
  const { categories, materials, user, learnedIds, quizHistory } = useLearning();

  const totalMaterials = materials.length;
  const learnedCount = learnedIds.length;
  const progressPct = totalMaterials > 0 ? Math.round((learnedCount / totalMaterials) * 100) : 0;
  const latestQuiz = quizHistory[0] || null;

  return (
    <div className="pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#B18A58]/30 batik-kawung-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8D9BE]/80 border border-[#B18A58]/50 text-xs font-semibold uppercase tracking-wider text-[#674634]">
                <Compass className="w-3.5 h-3.5 text-[#B18A58]" />
                <span>Budaya Jawa Tengah · Platform Edukasi</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#35251E] leading-[1.18]">
                Mengenal Aksara,{' '}
                <span className="text-[#674634] underline decoration-[#B18A58]/60 decoration-2 underline-offset-8">
                  Menjaga Warisan Budaya
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg text-[#674634] leading-relaxed max-w-2xl">
                <strong className="text-[#35251E]">SINAWU</strong> adalah ruang belajar Aksara Jawa
                berbasis web yang dirancang ramah bagi pelajar dan pemula. Pelajari bentuk asli
                aksara, cara membaca, tanda sandhangan, pasangan, hingga kuis interaktif dalam
                nuansa manuskrip Jawa klasik.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/pustaka"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#35251E] text-[#F8F2E8] font-semibold text-sm sm:text-base shadow-md hover:bg-[#674634] transition-all"
                >
                  <span>Mulai Belajar</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/latihan"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#FFFBF4] text-[#35251E] border border-[#B18A58] font-semibold text-sm sm:text-base hover:bg-[#E8D9BE]/60 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#B18A58]" />
                  <span>Ruang Latihan</span>
                </Link>

                <Link
                  to="/kuis"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-[#674634] hover:text-[#35251E] font-semibold text-sm sm:text-base hover:bg-[#E8D9BE]/40 transition-all"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Ikuti Kuis</span>
                </Link>
              </div>

              {/* Ringkasan Progress Cepat */}
              <div className="pt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#674634]">
                {user ? (
                  <>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFBF4]/90 border border-[#DECBB0]">
                      <CheckCircle2 className="w-4 h-4 text-[#B18A58]" />
                      <span>
                        <strong className="text-[#35251E]">{learnedCount}</strong> dari{' '}
                        <strong className="text-[#35251E]">{totalMaterials}</strong> materi selesai (
                        {progressPct}%)
                      </span>
                    </div>
                    {latestQuiz && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFBF4]/90 border border-[#DECBB0]">
                        <Award className="w-4 h-4 text-[#B18A58]" />
                        <span>
                          Nilai kuis terakhir:{' '}
                          <strong className="text-[#35251E]">{latestQuiz.score}</strong>
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFBF4]/90 border border-[#B18A58]/60 text-[#35251E] hover:bg-[#E8D9BE]/60 transition-colors font-medium"
                  >
                    <Award className="w-4 h-4 text-[#B18A58]" />
                    <span>Masuk akun untuk menyimpan progress & mengikuti Kuis</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Ilustrasi Manuskrip Hanacaraka */}
            <div className="lg:col-span-5">
              <ManuscriptFrame className="p-6 sm:p-8">
                <div className="text-center space-y-5">
                  <div className="flex flex-col items-center">
                    <img
                      src="/assets/brand/sinawu-logo.png"
                      alt="Logo SINAWU — Aksara Jawa Learning Platform"
                      className="h-28 sm:h-32 w-auto object-contain drop-shadow-xs"
                    />
                  </div>

                  <div className="grid grid-cols-5 gap-2 py-1">
                    {HANACARAKA_PREVIEW.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/materi/${materials.find((m) => m.slug === item.slug)?.id || 1}`}
                        className="group flex flex-col items-center p-2 rounded-xl bg-[#F8F2E8]/80 border border-[#DECBB0] hover:border-[#B18A58] hover:bg-[#FFFDF8] transition-all"
                      >
                        <AksaraGlyph
                          character={item.char}
                          slug={item.slug}
                          categorySlug="nglegena"
                          title={`Aksara ${item.label}`}
                          size="sm"
                          className="text-[#35251E] group-hover:scale-105 transition-transform"
                        />
                        <span className="mt-1 text-xs font-semibold text-[#674634] group-hover:text-[#35251E]">
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#35251E] text-[#F8F2E8] px-4 py-3.5 text-left">
                    <p className="aksara-jawa text-lg sm:text-xl text-[#E8D9BE] text-center tracking-wide">
                      ꦲꦤꦕꦫꦏ · ꦢꦠꦱꦮꦭ
                    </p>
                    <p className="mt-1 text-xs text-center text-[#E8D9BE]/80">
                      "Hana caraka, data sawala" — Awal kisah dua puluh aksara dasar Jawa.
                    </p>
                  </div>
                </div>
              </ManuscriptFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Pengenalan Aksara Jawa */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="manuscript-card rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                Pengenalan Aksara Jawa
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
                Aksara Silabis yang Hidup dalam Tradisi Nusantara
              </h2>
              <p className="text-sm sm:text-base text-[#674634] leading-relaxed">
                Aksara Jawa (Hanacaraka) merupakan sistem tulisan abugida—setiap huruf dasar
                (Nglegena) secara alami membawa bunyi vokal <em className="font-medium">/a/</em>.
                Untuk mengubah bunyi vokal, mematikan huruf, menulis angka, atau memberi penekanan
                kehormatan, Aksara Jawa menggunakan <strong>Sandhangan</strong>,{' '}
                <strong>Pasangan</strong>, <strong>Aksara Swara</strong>, dan{' '}
                <strong>Aksara Murda</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3.5">
                  <p className="font-display font-bold text-xl text-[#35251E]">6 Kategori</p>
                  <p className="text-xs text-[#674634]">Disusun bertahap dari dasar</p>
                </div>
                <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3.5">
                  <p className="font-display font-bold text-xl text-[#35251E]">75 Materi</p>
                  <p className="text-xs text-[#674634]">Lengkap dengan contoh kata</p>
                </div>
                <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3.5">
                  <p className="font-display font-bold text-xl text-[#35251E]">Aset Presisi</p>
                  <p className="text-xs text-[#674634]">Bentuk aksara konsisten & utuh</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#35251E] text-[#F8F2E8] p-6 border border-[#B18A58]/60 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#B18A58] uppercase tracking-wider font-semibold">
                  <span>Contoh Transformasi Bunyi</span>
                  <span>Sandhangan</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-[#674634]/45 p-3 border border-[#B18A58]/30">
                    <span className="aksara-jawa text-3xl text-[#F8F2E8] block">ꦏ</span>
                    <span className="text-xs text-[#E8D9BE] mt-1 block">Ka (dasar)</span>
                  </div>
                  <div className="rounded-xl bg-[#674634]/45 p-3 border border-[#B18A58]/30">
                    <span className="aksara-jawa text-3xl text-[#F8F2E8] block">ꦏꦶ</span>
                    <span className="text-xs text-[#E8D9BE] mt-1 block">Ki (+ Wulu)</span>
                  </div>
                  <div className="rounded-xl bg-[#674634]/45 p-3 border border-[#B18A58]/30">
                    <span className="aksara-jawa text-3xl text-[#F8F2E8] block">ꦏꦸ</span>
                    <span className="text-xs text-[#E8D9BE] mt-1 block">Ku (+ Suku)</span>
                  </div>
                </div>
                <p className="text-xs text-[#E8D9BE]/80 leading-relaxed">
                  Aksara pasangan dan sandhangan dipelajari pada kategori terpisah agar pemula
                  mudah memahami fungsi masing-masing tanda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GununganDivider label="Pustaka Materi" />
      </div>

      {/* Preview 6 Kategori Materi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
              Kurikulum Bertahap
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E] mt-1">
              Enam Kategori Pembelajaran
            </h2>
          </div>
          <Link
            to="/pustaka"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#674634] hover:text-[#35251E]"
          >
            <span>Lihat seluruh pustaka</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const catMaterials = materials.filter((m) => Number(m.category_id) === Number(cat.id));
            const doneCount = catMaterials.filter((m) => learnedIds.includes(Number(m.id))).length;
            return (
              <Link
                key={cat.id}
                to={`/pustaka?kategori=${cat.slug}`}
                className="group manuscript-card rounded-2xl p-6 hover:border-[#B18A58] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#E8D9BE]/80 text-[#35251E] text-xs font-semibold">
                      Tahap {cat.order_number || cat.id}
                    </span>
                    <span className="text-xs font-medium text-[#674634]">
                      {doneCount}/{catMaterials.length} selesai
                    </span>
                  </div>

                  <div className="mb-4 px-4 py-5 rounded-xl bg-[#F8F2E8] border border-[#DECBB0]/80 flex items-center justify-center min-h-[96px]">
                    <span
                      className="aksara-jawa text-2xl sm:text-3xl leading-[2.1] text-[#35251E] tracking-wide"
                      aria-label={`Contoh ${cat.name}`}
                    >
                      {cat.sampleChar}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#35251E] group-hover:text-[#674634] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs font-medium text-[#B18A58] mb-2">{cat.subtitle}</p>
                  <p className="text-sm text-[#674634] leading-relaxed">{cat.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8D9BE] flex items-center justify-between text-xs font-semibold text-[#35251E]">
                  <span>{catMaterials.length} Materi</span>
                  <span className="inline-flex items-center gap-1 text-[#674634] group-hover:text-[#35251E] group-hover:translate-x-0.5 transition-all">
                    Pelajari <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Alur Pembelajaran */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
            Alur Belajar SINAWU
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E] mt-1">
            Empat Langkah Mudah Menguasai Aksara Jawa
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARNING_STEPS.map(({ step, title, desc, icon: Icon, to }) => (
            <Link
              key={step}
              to={to}
              className="manuscript-card rounded-2xl p-5 hover:border-[#B18A58] transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display font-bold text-2xl text-[#B18A58]">{step}</span>
                <div className="w-10 h-10 rounded-xl bg-[#E8D9BE]/70 text-[#35251E] flex items-center justify-center group-hover:bg-[#35251E] group-hover:text-[#F8F2E8] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-display font-semibold text-base text-[#35251E] mb-1.5">
                {title}
              </h3>
              <p className="text-sm text-[#674634] leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

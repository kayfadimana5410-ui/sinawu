import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Lock,
  Sparkles,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';
import { fetchMaterialById } from '../services/api';

export function DetailMateriPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { categories, materials, user, isLearned, toggleLearned } = useLearning();
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const data = await fetchMaterialById(id);
      if (!active) return;
      setMaterial(data);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  const category = useMemo(() => {
    if (!material) return null;
    return categories.find((c) => Number(c.id) === Number(material.category_id)) || null;
  }, [categories, material]);

  const { prevMaterial, nextMaterial, positionInCategory, totalInCategory } = useMemo(() => {
    if (!material || materials.length === 0) {
      return { prevMaterial: null, nextMaterial: null, positionInCategory: 0, totalInCategory: 0 };
    }
    const idx = materials.findIndex((m) => Number(m.id) === Number(material.id));
    const catList = materials.filter(
      (m) => Number(m.category_id) === Number(material.category_id)
    );
    const catIdx = catList.findIndex((m) => Number(m.id) === Number(material.id));
    return {
      prevMaterial: idx > 0 ? materials[idx - 1] : null,
      nextMaterial: idx >= 0 && idx < materials.length - 1 ? materials[idx + 1] : null,
      positionInCategory: catIdx + 1,
      totalInCategory: catList.length,
    };
  }, [material, materials]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="h-96 rounded-2xl bg-[#E8D9BE]/40 animate-pulse border border-[#DECBB0]" />
      </div>
    );
  }

  if (!material) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="manuscript-card rounded-2xl p-10 space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#35251E]">Materi Tidak Ditemukan</h1>
          <p className="text-sm text-[#674634]">
            Materi yang kamu cari belum tersedia atau tautannya tidak valid.
          </p>
          <Link
            to="/pustaka"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Pustaka Aksara
          </Link>
        </div>
      </div>
    );
  }

  const learned = isLearned(material.id);
  const categorySlug = category?.slug || material.category_slug || '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#674634]">
        <Link to="/pustaka" className="hover:text-[#35251E] inline-flex items-center gap-1.5 font-medium">
          <BookOpen className="w-4 h-4" />
          Pustaka Aksara
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              to={`/pustaka?kategori=${category.slug}`}
              className="hover:text-[#35251E] font-medium"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-semibold text-[#35251E]">{material.title}</span>
      </nav>

      {/* Kartu Utama Detail Materi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Tampilan Aksara Berukuran Besar */}
        <div className="lg:col-span-5">
          <ManuscriptFrame className="p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58] mb-3">
              {category?.name || 'Materi Aksara'} · {positionInCategory}/{totalInCategory}
            </span>

            {categorySlug === 'sandhangan' && material.contextChar ? (
              <div className="w-full space-y-4">
                <div className="rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] p-4 flex flex-col items-center">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#674634] mb-1">
                    Contoh Penerapan pada Aksara Ka
                  </span>
                  <AksaraGlyph
                    character={material.contextChar}
                    slug={material.slug}
                    categorySlug={categorySlug}
                    title={`${material.title} pada aksara Ka`}
                    size="lg"
                    className="text-[#35251E]"
                  />
                </div>
                <div className="rounded-xl bg-[#FFFBF4] border border-[#E8D9BE] p-3 flex items-center justify-center gap-3">
                  <span className="text-xs font-medium text-[#674634]">Bentuk tanda tunggal:</span>
                  <AksaraGlyph
                    character={material.character}
                    slug={material.slug}
                    categorySlug={categorySlug}
                    title={`Tanda ${material.title}`}
                    size="sm"
                    className="text-[#35251E]"
                  />
                </div>
              </div>
            ) : (
              <div className="my-2 rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] w-full py-6 flex items-center justify-center">
                <AksaraGlyph
                  character={material.character}
                  slug={material.slug}
                  categorySlug={categorySlug}
                  title={material.title}
                  size="xl"
                  className="text-[#35251E]"
                />
              </div>
            )}

            {categorySlug === 'nglegena' && (
              <p className="mt-3 text-[11px] text-[#674634]">
                Aset visual Aksara Nglegena · Referensi Unicode:{' '}
                <span className="aksara-jawa text-sm text-[#35251E]">{material.character}</span>
              </p>
            )}

            {categorySlug === 'pasangan' && (
              <p className="mt-3 text-xs text-[#674634] leading-relaxed">
                Ditampilkan dalam konteks rangkaian <strong>Ka (ꦏ) + pangkon + target</strong>.
              </p>
            )}
          </ManuscriptFrame>
        </div>

        {/* Penjelasan & Contoh Penggunaan */}
        <div className="lg:col-span-7 space-y-6">
          <div className="manuscript-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                {material.groupLabel && (
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold mb-2">
                    {material.groupLabel}
                  </span>
                )}
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
                  {material.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!user) {
                    navigate('/login', {
                      state: {
                        from: location.pathname,
                        reason:
                          'Masuk atau daftar akun terlebih dahulu untuk menandai materi selesai dan menyimpan progress belajarmu.',
                      },
                    });
                    return;
                  }
                  toggleLearned(material.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  learned
                    ? 'bg-[#35251E] text-[#F8F2E8] shadow-sm'
                    : 'bg-[#F8F2E8] text-[#35251E] border border-[#B18A58] hover:bg-[#E8D9BE]/70'
                }`}
              >
                {!user ? (
                  <>
                    <Lock className="w-4 h-4 text-[#B18A58]" />
                    <span>Masuk untuk Simpan Progress</span>
                  </>
                ) : learned ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#B18A58]" />
                    <span>Sudah Dipelajari</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-[#B18A58]" />
                    <span>Tandai Selesai Dipelajari</span>
                  </>
                )}
              </button>
            </div>

            {/* Cara Membaca */}
            <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B18A58] block mb-1">
                Cara Membaca
              </span>
              <p className="font-display text-xl font-bold text-[#35251E]">
                “{material.latin_reading}”
              </p>
            </div>

            {/* Penjelasan Fungsi & Bentuk */}
            <div>
              <h2 className="font-display font-semibold text-base text-[#35251E] mb-2">
                Penjelasan & Fungsi
              </h2>
              <p className="text-sm sm:text-base text-[#674634] leading-relaxed">
                {material.content}
              </p>
            </div>

            {/* Contoh Penggunaan */}
            <div className="rounded-xl bg-[#35251E] text-[#F8F2E8] p-5 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B18A58] block">
                Contoh Penulisan & Penggunaan
              </span>
              <p className="aksara-jawa text-2xl sm:text-3xl text-[#F8F2E8]">
                {material.example}
              </p>
              {material.example_detail && (
                <p className="text-xs sm:text-sm text-[#E8D9BE]/85 leading-relaxed pt-1">
                  {material.example_detail}
                </p>
              )}
            </div>

            {/* Aksi Cepat ke Latihan */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={`/latihan?kategori=${categorySlug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#674634] hover:text-[#35251E]"
              >
                <Sparkles className="w-4 h-4 text-[#B18A58]" />
                <span>Latihan untuk kategori {category?.name}</span>
              </Link>
            </div>
          </div>

          {/* Navigasi Sebelumnya & Selanjutnya */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevMaterial ? (
              <Link
                to={`/materi/${prevMaterial.id}`}
                className="manuscript-card rounded-xl p-4 flex items-center gap-3 hover:border-[#B18A58] transition-all group"
              >
                <ArrowLeft className="w-5 h-5 text-[#B18A58] shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-[#674634] block">
                    Materi Sebelumnya
                  </span>
                  <span className="font-display font-semibold text-sm text-[#35251E] truncate block">
                    {prevMaterial.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextMaterial && (
              <Link
                to={`/materi/${nextMaterial.id}`}
                className="manuscript-card rounded-xl p-4 flex items-center justify-end gap-3 text-right hover:border-[#B18A58] transition-all group"
              >
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-[#674634] block">
                    Materi Selanjutnya
                  </span>
                  <span className="font-display font-semibold text-sm text-[#35251E] truncate block">
                    {nextMaterial.title}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-[#B18A58] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Info, Search } from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { GununganDivider } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';

export function PustakaPage() {
  const { categories, materials, learnedIds, loading } = useLearning();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const activeCategorySlug = searchParams.get('kategori') || 'semua';

  const activeCategory = useMemo(
    () => categories.find((c) => c.slug === activeCategorySlug) || null,
    [categories, activeCategorySlug]
  );

  const filteredCategories = useMemo(() => {
    if (activeCategorySlug === 'semua') return categories;
    return categories.filter((c) => c.slug === activeCategorySlug);
  }, [categories, activeCategorySlug]);

  const normalizedQuery = query.trim().toLowerCase();

  const selectCategory = (slug) => {
    if (slug === 'semua') {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: slug });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header Pustaka */}
      <div className="manuscript-card rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58]">
              <BookOpen className="w-4 h-4" />
              <span>Pustaka Aksara</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              Kumpulan Materi Aksara Jawa
            </h1>
            <p className="text-sm sm:text-base text-[#674634] leading-relaxed">
              Pilih kategori pembelajaran atau cari aksara tertentu. Setiap materi yang telah kamu
              pelajari akan ditandai otomatis untuk membantu memantau perkembangan belajarmu.
            </p>
          </div>

          {/* Pencarian Materi */}
          <div className="w-full lg:w-80">
            <label htmlFor="pustaka-search" className="sr-only">
              Cari aksara atau cara baca
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="pustaka-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari aksara, contoh, atau bacaan..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/50 text-sm text-[#35251E] placeholder:text-[#674634]/65 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
              />
            </div>
          </div>
        </div>

        {/* Filter Tab Kategori */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori aksara">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategorySlug === 'semua'}
            onClick={() => selectCategory('semua')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeCategorySlug === 'semua'
                ? 'bg-[#35251E] text-[#F8F2E8] shadow-sm'
                : 'bg-[#E8D9BE]/65 text-[#674634] hover:bg-[#E8D9BE] hover:text-[#35251E]'
            }`}
          >
            Semua Kategori ({materials.length})
          </button>

          {categories.map((cat) => {
            const count = materials.filter((m) => Number(m.category_id) === Number(cat.id)).length;
            const isSelected = activeCategorySlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#35251E] text-[#F8F2E8] shadow-sm'
                    : 'bg-[#E8D9BE]/65 text-[#674634] hover:bg-[#E8D9BE] hover:text-[#35251E]'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div
              key={idx}
              className="h-44 rounded-2xl bg-[#E8D9BE]/40 animate-pulse border border-[#DECBB0]"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {filteredCategories.map((cat) => {
            const catItems = materials
              .filter((m) => Number(m.category_id) === Number(cat.id))
              .filter((m) => {
                if (!normalizedQuery) return true;
                return (
                  m.title.toLowerCase().includes(normalizedQuery) ||
                  m.latin_reading.toLowerCase().includes(normalizedQuery) ||
                  m.example.toLowerCase().includes(normalizedQuery) ||
                  m.character.includes(normalizedQuery)
                );
              });

            const totalInCat = materials.filter(
              (m) => Number(m.category_id) === Number(cat.id)
            ).length;
            const learnedInCat = materials.filter(
              (m) => Number(m.category_id) === Number(cat.id) && learnedIds.includes(Number(m.id))
            ).length;

            if (normalizedQuery && catItems.length === 0) return null;

            return (
              <section key={cat.id} aria-labelledby={`cat-heading-${cat.slug}`}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2
                        id={`cat-heading-${cat.slug}`}
                        className="font-display text-xl sm:text-2xl font-bold text-[#35251E]"
                      >
                        {cat.name}
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E8D9BE] text-[#35251E]">
                        {learnedInCat}/{totalInCat} dipelajari
                      </span>
                    </div>
                    <p className="text-sm text-[#674634] mt-1 max-w-3xl">{cat.description}</p>
                  </div>
                </div>

                {/* Catatan pedagogis khusus Sandhangan & Pasangan sesuai standar visual */}
                {cat.slug === 'sandhangan' && (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-[#E8D9BE]/55 border border-[#B18A58]/50 px-4 py-3 text-xs sm:text-sm text-[#35251E]">
                    <Info className="w-4 h-4 text-[#B18A58] shrink-0 mt-0.5" />
                    <span>
                      Setiap kartu Sandhangan menampilkan tanda asli sekaligus contohnya saat
                      melekat pada aksara induk <strong>Ka (ꦏ)</strong> agar posisi penulisan jelas.
                    </span>
                  </div>
                )}

                {cat.slug === 'pasangan' && (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-[#E8D9BE]/55 border border-[#B18A58]/50 px-4 py-3 text-xs sm:text-sm text-[#35251E]">
                    <Info className="w-4 h-4 text-[#B18A58] shrink-0 mt-0.5" />
                    <span>
                      Aksara Pasangan dipisahkan dari Aksara Nglegena dan ditampilkan dalam konteks
                      rangkaian <strong>Ka + pangkon + aksara pasangan</strong> untuk menunjukkan
                      posisi penulisannya secara tepat.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {catItems.map((item) => {
                    const learned = learnedIds.includes(Number(item.id));
                    const displayChar =
                      cat.slug === 'sandhangan' && item.contextChar
                        ? item.contextChar
                        : item.character;

                    return (
                      <Link
                        key={item.id}
                        to={`/materi/${item.id}`}
                        className={`group relative manuscript-card rounded-2xl p-4 flex flex-col items-center text-center transition-all hover:-translate-y-0.5 hover:border-[#B18A58] ${
                          learned ? 'ring-1 ring-[#B18A58]/60' : ''
                        }`}
                      >
                        {learned && (
                          <span
                            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#35251E] text-[#F8F2E8] text-[10px] font-semibold"
                            title="Sudah dipelajari"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#B18A58]" />
                            Selesai
                          </span>
                        )}

                        <div className="my-2 flex items-center justify-center rounded-xl bg-[#F8F2E8] border border-[#E8D9BE] w-full py-2 min-h-[104px] group-hover:bg-[#FFFDF8] transition-colors">
                          <AksaraGlyph
                            character={displayChar}
                            slug={item.slug}
                            categorySlug={cat.slug}
                            title={item.title}
                            size="md"
                            className="text-[#35251E]"
                          />
                        </div>

                        <h3 className="font-display font-semibold text-sm sm:text-base text-[#35251E] mt-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#674634] font-medium mt-0.5">
                          Dibaca: <strong className="text-[#35251E]">{item.latin_reading}</strong>
                        </p>
                      </Link>
                    );
                  })}
                </div>

                {activeCategory && <GununganDivider />}
              </section>
            );
          })}

          {normalizedQuery &&
            filteredCategories.every(
              (cat) =>
                materials.filter(
                  (m) =>
                    Number(m.category_id) === Number(cat.id) &&
                    (m.title.toLowerCase().includes(normalizedQuery) ||
                      m.latin_reading.toLowerCase().includes(normalizedQuery) ||
                      m.example.toLowerCase().includes(normalizedQuery) ||
                      m.character.includes(normalizedQuery))
                ).length === 0
            ) && (
              <div className="manuscript-card rounded-2xl p-10 text-center">
                <p className="font-display font-semibold text-lg text-[#35251E]">
                  Materi tidak ditemukan
                </p>
                <p className="text-sm text-[#674634] mt-1">
                  Coba kata kunci lain seperti "ha", "wulu", "pasangan", atau "angka".
                </p>
              </div>
            )}
        </div>
      )}
    </div>
  );
}

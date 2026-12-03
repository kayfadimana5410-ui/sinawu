import React from 'react';

const NGLEGENA_PNG_MAP = {
  ha: '/assets/aksara/nglegena/01_ha.png',
  na: '/assets/aksara/nglegena/02_na.png',
  ca: '/assets/aksara/nglegena/03_ca.png',
  ra: '/assets/aksara/nglegena/04_ra.png',
  ka: '/assets/aksara/nglegena/05_ka.png',
  da: '/assets/aksara/nglegena/06_da.png',
  ta: '/assets/aksara/nglegena/07_ta.png',
  sa: '/assets/aksara/nglegena/08_sa.png',
  wa: '/assets/aksara/nglegena/09_wa.png',
  la: '/assets/aksara/nglegena/10_la.png',
  pa: '/assets/aksara/nglegena/11_pa.png',
  dha: '/assets/aksara/nglegena/12_dha.png',
  ja: '/assets/aksara/nglegena/13_ja.png',
  ya: '/assets/aksara/nglegena/14_ya.png',
  nya: '/assets/aksara/nglegena/15_nya.png',
  ma: '/assets/aksara/nglegena/16_ma.png',
  ga: '/assets/aksara/nglegena/17_ga.png',
  ba: '/assets/aksara/nglegena/18_ba.png',
  tha: '/assets/aksara/nglegena/19_tha.png',
  nga: '/assets/aksara/nglegena/20_nga.png',
};

const SIZE_MAP = {
  xs: { box: 'w-11 h-11', img: 'w-9 h-9', text: 'text-2xl' },
  sm: { box: 'w-14 h-14', img: 'w-12 h-12', text: 'text-3xl' },
  md: { box: 'w-24 h-24', img: 'w-20 h-20', text: 'text-5xl' },
  lg: { box: 'w-36 h-36', img: 'w-32 h-32', text: 'text-7xl' },
  xl: { box: 'w-48 h-48 sm:w-56 sm:h-56', img: 'w-44 h-44 sm:w-52 sm:h-52', text: 'text-8xl sm:text-9xl' },
};

/**
 * Merender karakter Aksara Jawa secara utuh dan jelas:
 * - Untuk 20 Aksara Nglegena tunggal: menggunakan aset gambar PNG resmi (/assets/aksara/nglegena/).
 * - Untuk kategori lain (Sandhangan, Pasangan, Swara, Angka, Murda) & rangkaian kata:
 *   menggunakan font Noto Sans Javanese dengan ruang tampilan lega agar diakritik tidak terpotong.
 */
export function AksaraGlyph({
  character,
  slug = '',
  categorySlug = '',
  title = '',
  size = 'md',
  className = '',
  preferAsset = true,
}) {
  const cleanSlug = slug?.toLowerCase().trim();
  const pngSrc = preferAsset && cleanSlug ? NGLEGENA_PNG_MAP[cleanSlug] : null;
  const isSingleNglegena =
    Boolean(pngSrc) &&
    (categorySlug === 'nglegena' || !categorySlug) &&
    character &&
    [...character].length === 1;

  const sizing = SIZE_MAP[size] || SIZE_MAP.md;
  const accessibleLabel = title || `Aksara Jawa ${character || cleanSlug || ''}`;

  if (isSingleNglegena) {
    return (
      <div
        className={`inline-flex items-center justify-center select-none ${sizing.box} p-1.5 ${className}`}
      >
        <img
          src={pngSrc}
          alt={accessibleLabel}
          className={`${sizing.img} max-w-full max-h-full object-contain mix-blend-multiply`}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${sizing.box} px-3 py-2 ${className}`}
      role="img"
      aria-label={accessibleLabel}
    >
      <span
        className={`aksara-jawa ${sizing.text} leading-[1.9] tracking-normal text-current whitespace-nowrap`}
      >
        {character}
      </span>
    </div>
  );
}

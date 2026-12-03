import { normalizeLatinAnswer } from './conversionQuestions';

const RIGHT_SIDE_PASANGAN = new Set(['pasangan-ha', 'pasangan-sa', 'pasangan-pa']);

const NGLEGENA_ROWS = [
  { slugs: ['ha', 'na', 'ca', 'ra', 'ka'], label: 'Baris 1 (Ha Na Ca Ra Ka)' },
  { slugs: ['da', 'ta', 'sa', 'wa', 'la'], label: 'Baris 2 (Da Ta Sa Wa La)' },
  { slugs: ['pa', 'dha', 'ja', 'ya', 'nya'], label: 'Baris 3 (Pa Dha Ja Ya Nya)' },
  { slugs: ['ma', 'ga', 'ba', 'tha', 'nga'], label: 'Baris 4 (Ma Ga Ba Tha Nga)' },
];

function getAnalysisQuestion(material, categorySlug) {
  if (categorySlug === 'nglegena') {
    const row =
      NGLEGENA_ROWS.find((r) => r.slugs.includes(material.slug)) || NGLEGENA_ROWS[0];
    return {
      analysisPrompt: 'Identifikasi posisi aksara ini dalam urutan Hanacaraka:',
      analysisOptions: NGLEGENA_ROWS.map((r) => r.label),
      correctAnalysis: row.label,
    };
  }

  if (categorySlug === 'sandhangan') {
    const group = material.groupLabel || 'Sandhangan Swara (Pengubah Vokal)';
    let normalizedGroup = 'Pengubah Vokal (Sandhangan Swara)';
    if (group.includes('Panyigeg')) {
      normalizedGroup = 'Penutup Suku Kata (Panyigeg Wanda)';
    } else if (group.includes('Wyanjana')) {
      normalizedGroup = 'Sisipan Konsonan (Wyanjana)';
    }
    return {
      analysisPrompt: 'Analisis fungsi utama sandhangan pada kartu ini:',
      analysisOptions: [
        'Pengubah Vokal (Sandhangan Swara)',
        'Penutup Suku Kata (Panyigeg Wanda)',
        'Sisipan Konsonan (Wyanjana)',
        'Penanda Huruf Kapital Kehormatan',
      ],
      correctAnalysis: normalizedGroup,
    };
  }

  if (categorySlug === 'pasangan') {
    const isRight = RIGHT_SIDE_PASANGAN.has(material.slug);
    const correct = isRight
      ? 'Di samping kanan aksara yang dipasangi'
      : 'Di bawah aksara yang dipasangi';
    return {
      analysisPrompt: 'Analisis posisi penulisan pasangan pada rangkaian ini:',
      analysisOptions: [
        'Di samping kanan aksara yang dipasangi',
        'Di bawah aksara yang dipasangi',
        'Di atas aksara yang dipasangi',
        'Di sebelah kiri mendahului aksara',
      ],
      correctAnalysis: correct,
    };
  }

  // Swara, Angka Jawa, Murda: analisis kategori & aturan penulisannya
  const categoryRules = {
    swara: 'Aksara Swara — Vokal mandiri (tidak boleh ditambah sandhangan swara)',
    angka: 'Angka Jawa — Bilangan tradisional (diapit tanda pada pangkat ꧇)',
    murda: 'Aksara Murda — Huruf kapital kehormatan (nama tokoh, gelar, tempat)',
  };

  return {
    analysisPrompt: 'Identifikasi jenis & aturan penggunaan karakter pada kartu ini:',
    analysisOptions: [
      categoryRules.swara,
      categoryRules.angka,
      categoryRules.murda,
      'Aksara Nglegena — Aksara konsonan dasar bervokal bawaan /a/',
    ],
    correctAnalysis:
      categoryRules[categorySlug] ||
      'Aksara Nglegena — Aksara konsonan dasar bervokal bawaan /a/',
  };
}

function getAcceptedReadings(material, categorySlug) {
  const accepted = new Set();
  const add = (val) => {
    const norm = normalizeLatinAnswer(val);
    if (norm) accepted.add(norm);
  };

  if (categorySlug === 'nglegena') {
    add(material.slug);
    add(`aksara ${material.slug}`);
    if (material.slug === 'ha') add('a');
  } else if (categorySlug === 'sandhangan') {
    const syllable = material.example?.split('(')[1]?.split(')')[0]?.trim();
    if (syllable) add(syllable);
    add(material.slug.replace('-', ' '));
    add(material.title);
    add(material.latin_reading);
    if (material.slug === 'pangkon') add('k');
    if (material.slug === 'wulu') add('i');
    if (material.slug === 'suku') add('u');
    if (material.slug === 'taling') add('e');
    if (material.slug === 'pepet') add('e');
    if (material.slug === 'taling-tarung') add('o');
  } else if (categorySlug === 'pasangan') {
    const shortName = material.slug.replace('pasangan-', '');
    add(shortName);
    add(`k-${shortName}`);
    add(`k${shortName}`);
    add(`k ${shortName}`);
    add(`pasangan ${shortName}`);
  } else if (categorySlug === 'swara') {
    const vowel = material.slug.replace('swara-', '');
    add(vowel);
    add(`swara ${vowel}`);
    add(`aksara swara ${vowel}`);
  } else if (categorySlug === 'angka') {
    const numWords = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
    const digit = material.slug.replace('angka-', '');
    add(digit);
    add(`angka ${digit}`);
    add(`angka jawa ${digit}`);
    const idx = Number(digit);
    if (numWords[idx]) add(numWords[idx]);
  } else if (categorySlug === 'murda') {
    const base = material.slug.replace('murda-', '');
    add(base);
    add(`${base} murda`);
    add(`murda ${base}`);
    add(`aksara murda ${base}`);
  }

  return Array.from(accepted);
}

export function buildGameCardFromMaterial(material, category, index) {
  const categorySlug = material.category_slug || category?.slug || '';
  const displayChar =
    categorySlug === 'sandhangan' && material.contextChar
      ? material.contextChar
      : material.character;

  const analysis = getAnalysisQuestion(material, categorySlug);
  const acceptedReadings = getAcceptedReadings(material, categorySlug);

  return {
    id: `gc-${material.id}-${index}`,
    type: 'game_card',
    category_id: material.category_id,
    category_slug: categorySlug,
    category_name: category?.name || '',
    slug: material.slug,
    title: material.title,
    character: displayChar,
    latin_reading: material.latin_reading,
    example: material.example,
    question: `Identifikasi & analisis kartu ${category?.name || 'Aksara Jawa'} berikut:`,
    analysisPrompt: analysis.analysisPrompt,
    analysisOptions: analysis.analysisOptions,
    correctAnalysis: analysis.correctAnalysis,
    acceptedReadings,
    explanation: material.content,
  };
}

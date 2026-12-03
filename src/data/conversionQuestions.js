// Soal Konversi Aksara Jawa -> Latin terkurasi untuk mode Kuis Konversi
export const CONVERSION_QUESTIONS = [
  {
    id: 'conv-1',
    category_id: 1,
    character: 'ꦲꦤ',
    accepted_answers: ['hana', 'ana'],
    display_answer: 'hana',
    hint: 'Terdiri dari aksara Ha + Na (2 suku kata dasar).',
    explanation: 'ꦲ (ha) + ꦤ (na) dibaca "hana" (berarti ada).',
  },
  {
    id: 'conv-2',
    category_id: 1,
    character: 'ꦤꦒ',
    accepted_answers: ['naga'],
    display_answer: 'naga',
    hint: 'Aksara Na diikuti aksara Ga.',
    explanation: 'ꦤ (na) + ꦒ (ga) dibaca "naga".',
  },
  {
    id: 'conv-3',
    category_id: 1,
    character: 'ꦕꦫ',
    accepted_answers: ['cara'],
    display_answer: 'cara',
    hint: 'Aksara Ca diikuti aksara Ra.',
    explanation: 'ꦕ (ca) + ꦫ (ra) dibaca "cara".',
  },
  {
    id: 'conv-4',
    category_id: 1,
    character: 'ꦫꦗ',
    accepted_answers: ['raja'],
    display_answer: 'raja',
    hint: 'Aksara Ra diikuti aksara Ja.',
    explanation: 'ꦫ (ra) + ꦗ (ja) dibaca "raja".',
  },
  {
    id: 'conv-5',
    category_id: 1,
    character: 'ꦏꦕ',
    accepted_answers: ['kaca'],
    display_answer: 'kaca',
    hint: 'Aksara Ka diikuti aksara Ca.',
    explanation: 'ꦏ (ka) + ꦕ (ca) dibaca "kaca".',
  },
  {
    id: 'conv-6',
    category_id: 1,
    character: 'ꦗꦮ',
    accepted_answers: ['jawa'],
    display_answer: 'jawa',
    hint: 'Aksara Ja diikuti aksara Wa.',
    explanation: 'ꦗ (ja) + ꦮ (wa) dibaca "jawa".',
  },
  {
    id: 'conv-7',
    category_id: 1,
    character: 'ꦩꦠ',
    accepted_answers: ['mata'],
    display_answer: 'mata',
    hint: 'Aksara Ma diikuti aksara Ta.',
    explanation: 'ꦩ (ma) + ꦠ (ta) dibaca "mata".',
  },
  {
    id: 'conv-8',
    category_id: 1,
    character: 'ꦭꦫ',
    accepted_answers: ['lara'],
    display_answer: 'lara',
    hint: 'Aksara La diikuti aksara Ra.',
    explanation: 'ꦭ (la) + ꦫ (ra) dibaca "lara" (sakit).',
  },
  {
    id: 'conv-9',
    category_id: 1,
    character: 'ꦲꦤꦕꦫꦏ',
    accepted_answers: ['hanacaraka', 'ha na ca ra ka'],
    display_answer: 'hanacaraka',
    hint: 'Lima aksara pembuka deret Carakan Jawa.',
    explanation: 'ꦲ (ha) + ꦤ (na) + ꦕ (ca) + ꦫ (ra) + ꦏ (ka) = "hanacaraka".',
  },
  {
    id: 'conv-10',
    category_id: 2,
    character: 'ꦧꦸꦏꦸ',
    accepted_answers: ['buku'],
    display_answer: 'buku',
    hint: 'Ba + suku dan Ka + suku.',
    explanation: 'ꦧꦸ (bu) + ꦏꦸ (ku) dibaca "buku".',
  },
  {
    id: 'conv-11',
    category_id: 2,
    character: 'ꦱꦠꦺ',
    accepted_answers: ['sate', 'saté'],
    display_answer: 'saté (sate)',
    hint: 'Sa diikuti Ta yang diberi sandhangan Taling.',
    explanation: 'ꦱ (sa) + ꦠꦺ (té) dibaca "saté".',
  },
  {
    id: 'conv-12',
    category_id: 2,
    character: 'ꦏꦺꦴꦠ',
    accepted_answers: ['kota'],
    display_answer: 'kota',
    hint: 'Ka diapit Taling Tarung lalu diikuti Ta.',
    explanation: 'ꦏꦺꦴ (ko) + ꦠ (ta) dibaca "kota".',
  },
  {
    id: 'conv-13',
    category_id: 2,
    character: 'ꦥꦱꦂ',
    accepted_answers: ['pasar'],
    display_answer: 'pasar',
    hint: 'Pa + Sa yang diberi sandhangan Layar (-r).',
    explanation: 'ꦥ (pa) + ꦱꦂ (sar) dibaca "pasar".',
  },
  {
    id: 'conv-14',
    category_id: 2,
    character: 'ꦒꦗꦃ',
    accepted_answers: ['gajah'],
    display_answer: 'gajah',
    hint: 'Ga + Ja yang diberi sandhangan Wignyan (-h).',
    explanation: 'ꦒ (ga) + ꦗꦃ (jah) dibaca "gajah".',
  },
  {
    id: 'conv-15',
    category_id: 2,
    character: 'ꦒꦸꦤꦸꦁ',
    accepted_answers: ['gunung'],
    display_answer: 'gunung',
    hint: 'Ga+suku diikuti Na+suku+cecak (-ng).',
    explanation: 'ꦒꦸ (gu) + ꦤꦸꦁ (nung) dibaca "gunung".',
  },
  {
    id: 'conv-16',
    category_id: 3,
    character: 'ꦏ꧀ꦤ',
    accepted_answers: ['k-na', 'kna'],
    display_answer: 'k-na',
    hint: 'Ka dimatikan oleh Pasangan Na (tulis tanpa spasi atau pakai tanda hubung).',
    explanation: 'Aksara Ka (ꦏ) + Pasangan Na (꧀ꦤ) dibaca "k-na".',
  },
  {
    id: 'conv-17',
    category_id: 4,
    character: 'ꦄꦒꦸꦱ꧀',
    accepted_answers: ['agus'],
    display_answer: 'Agus',
    hint: 'Aksara Swara A + Ga+suku + Sa+pangkon.',
    explanation: 'ꦄ (A) + ꦒꦸ (gu) + ꦱ꧀ (s) dibaca "Agus".',
  },
  {
    id: 'conv-18',
    category_id: 5,
    character: '꧇꧒꧐꧒꧖꧇',
    accepted_answers: ['2026'],
    display_answer: '2026',
    hint: 'Empat digit angka Jawa yang diapit pada pangkat.',
    explanation: '꧒ (2), ꧐ (0), ꧒ (2), ꧖ (6) membentuk bilangan 2026.',
  },
  {
    id: 'conv-19',
    category_id: 6,
    character: 'ꦯꦸꦫꦧꦪ',
    accepted_answers: ['surabaya'],
    display_answer: 'Surabaya',
    hint: 'Murda Sa+suku + Ra + Ba + Ya (nama kota besar di Jawa Timur).',
    explanation: 'ꦯꦸ (Su) + ꦫ (ra) + ꦧ (ba) + ꦪ (ya) dibaca "Surabaya".',
  },
];

export function normalizeLatinAnswer(raw = '') {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[éèê]/g, 'e')
    .replace(/['"`]/g, '')
    .replace(/\s+/g, ' ');
}

export function isConversionAnswerCorrect(userInput, acceptedAnswers = []) {
  const normUser = normalizeLatinAnswer(userInput);
  if (!normUser) return false;
  return acceptedAnswers.some((ans) => normalizeLatinAnswer(ans) === normUser);
}

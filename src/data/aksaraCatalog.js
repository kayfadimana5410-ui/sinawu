// Katalog lengkap materi pembelajaran SINAWU (75 materi across 6 kategori)
// Mengikuti PRD v1.0 & Hybrid Asset Pack SINAWU.

export const CATEGORIES = [
  {
    id: 1,
    slug: 'nglegena',
    name: 'Aksara Nglegena',
    subtitle: '20 Aksara Dasar Hanacaraka',
    description:
      'Aksara dasar (carakan) berjumlah 20 huruf yang masing-masing memiliki vokal bawaan /a/ atau /ɔ/ sebelum diberi sandhangan.',
    sampleChar: 'ꦲꦤꦕꦫꦏ',
    order_number: 1,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    slug: 'sandhangan',
    name: 'Sandhangan',
    subtitle: 'Tanda Vokal & Penanda Bunyi',
    description:
      'Tanda diakritik untuk mengubah bunyi vokal bawaan aksara nglegena, menutup suku kata (panyigeg), maupun menyisipkan konsonan (wyanjana).',
    sampleChar: 'ꦏꦶꦏꦸꦏꦺꦏꦺꦴ',
    order_number: 2,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 3,
    slug: 'pasangan',
    name: 'Aksara Pasangan',
    subtitle: 'Bentuk & Fungsi Pasangan',
    description:
      'Pasangan berfungsi mematikan vokal bawaan aksara sebelumnya di tengah kata/kalimat. Ditampilkan dalam konteks rangkaian Ka + pangkon + target.',
    sampleChar: 'ꦏ꧀ꦲ',
    order_number: 3,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 4,
    slug: 'swara',
    name: 'Aksara Swara',
    subtitle: 'Aksara Vokal Mandiri',
    description:
      'Lima aksara vokal mandiri (A, I, U, E, O) yang digunakan untuk menuliskan kata serapan asing atau penegasan bunyi vokal awal.',
    sampleChar: 'ꦄꦆꦈꦌꦎ',
    order_number: 4,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 5,
    slug: 'angka',
    name: 'Angka Jawa',
    subtitle: 'Bilangan 0 sampai 9',
    description:
      'Sistem penulisan angka tradisional Jawa dari 0 hingga 9 yang lazim diapit tanda pada pangkat (꧇) saat ditulis dalam kalimat.',
    sampleChar: '꧐꧑꧒꧓꧔',
    order_number: 5,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 6,
    slug: 'murda',
    name: 'Aksara Murda',
    subtitle: 'Aksara Kapital Kehormatan',
    description:
      'Delapan aksara khusus yang berfungsi seperti huruf kapital untuk menuliskan nama tokoh terhormat, gelar, tempat bersejarah, atau lembaga.',
    sampleChar: 'ꦟꦑꦡꦯꦦ',
    order_number: 6,
    created_at: '2026-01-01T00:00:00Z',
  },
];

const NGLEGENA_ITEMS = [
  {
    slug: 'ha',
    title: 'Aksara Ha',
    character: 'ꦲ',
    latin_reading: 'ha / a',
    content:
      'Aksara pertama dalam urutan Hanacaraka. Pada posisi awal kata sering dibaca /a/ atau /ha/ ringan. Menjadi pembuka filosofi "Hana caraka" (ada utusan).',
    example: 'ꦲꦤ (hana)',
    example_detail: 'ꦲ + ꦤ = hana — berarti "ada".',
  },
  {
    slug: 'na',
    title: 'Aksara Na',
    character: 'ꦤ',
    latin_reading: 'na',
    content:
      'Aksara kedua dalam deret Hanacaraka yang melambangkan konsonan nasal /n/ dengan vokal bawaan /a/. Perhatikan dua lengkungan sejajarnya.',
    example: 'ꦤꦒ (naga)',
    example_detail: 'ꦤ + ꦒ = naga — hewan mitologi ular besar.',
  },
  {
    slug: 'ca',
    title: 'Aksara Ca',
    character: 'ꦕ',
    latin_reading: 'ca',
    content:
      'Aksara ketiga yang melambangkan bunyi /c/ seperti pada kata "cakra". Memiliki ciri khas lengkungan kecil di bagian kiri bawah.',
    example: 'ꦕꦫ (cara)',
    example_detail: 'ꦕ + ꦫ = cara — berarti "cara" atau "gaya".',
  },
  {
    slug: 'ra',
    title: 'Aksara Ra',
    character: 'ꦫ',
    latin_reading: 'ra',
    content:
      'Aksara keempat yang melambangkan bunyi /r/. Bentuknya sederhana dengan dua kaki vertikal dan garis penghubung melengkung di atas.',
    example: 'ꦫꦗ (raja)',
    example_detail: 'ꦫ + ꦗ = raja — pemimpin kerajaan.',
  },
  {
    slug: 'ka',
    title: 'Aksara Ka',
    character: 'ꦏ',
    latin_reading: 'ka',
    content:
      'Aksara kelima penutup baris pertama "Ha Na Ca Ra Ka". Memiliki tiga kaki vertikal dengan kaitan di tengah sebelah kiri.',
    example: 'ꦏꦕ (kaca)',
    example_detail: 'ꦏ + ꦕ = kaca — cermin atau halaman buku.',
  },
  {
    slug: 'da',
    title: 'Aksara Da',
    character: 'ꦢ',
    latin_reading: 'da',
    content:
      'Aksara keenam (pembuka baris "Da Ta Sa Wa La"). Dilafalkan ringan dengan ujung lidah menyentuh gigi atas (dental /d/), berbeda dari Dha.',
    example: 'ꦢꦭꦤ꧀ (dalan)',
    example_detail: 'ꦢ + ꦭ + ꦤ꧀ = dalan — berarti "jalan".',
  },
  {
    slug: 'ta',
    title: 'Aksara Ta',
    character: 'ꦠ',
    latin_reading: 'ta',
    content:
      'Aksara ketujuh yang melambangkan konsonan dental /t/ (seperti pada kata "tali"). Berbeda dengan Tha yang bersifat retrofleks.',
    example: 'ꦠꦩ (tama)',
    example_detail: 'ꦠ + ꦩ = tama — berarti "utama" atau "baik".',
  },
  {
    slug: 'sa',
    title: 'Aksara Sa',
    character: 'ꦱ',
    latin_reading: 'sa',
    content:
      'Aksara kedelapan dengan bunyi desis /s/. Ditandai oleh lekukan khas di tengah kaki kiri menyerupai angka dua terbalik.',
    example: 'ꦱꦥ (sapa)',
    example_detail: 'ꦱ + ꦥ = sapa — kata tanya "siapa".',
  },
  {
    slug: 'wa',
    title: 'Aksara Wa',
    character: 'ꦮ',
    latin_reading: 'wa',
    content:
      'Aksara kesembilan untuk bunyi semivokal /w/. Bentuknya mirip aksara Pa namun memiliki lengkungan atas yang tersambung khas.',
    example: 'ꦮꦫ (wara)',
    example_detail: 'ꦮ + ꦫ = wara — kabar atau pengumuman.',
  },
  {
    slug: 'la',
    title: 'Aksara La',
    character: 'ꦭ',
    latin_reading: 'la',
    content:
      'Aksara kesepuluh penutup baris "Da Ta Sa Wa La" (utusan yang berselisih). Melambangkan bunyi konsonan lateral /l/.',
    example: 'ꦭꦫ (lara)',
    example_detail: 'ꦭ + ꦫ = lara — berarti "sakit".',
  },
  {
    slug: 'pa',
    title: 'Aksara Pa',
    character: 'ꦥ',
    latin_reading: 'pa',
    content:
      'Aksara kesebelas pembuka baris "Pa Dha Ja Ya Nya" (sama-sama sakti). Melambangkan konsonan bilabial /p/ dengan dua kaki terbuka.',
    example: 'ꦥꦢ (pada)',
    example_detail: 'ꦥ + ꦢ = pada — bait tembang atau sama.',
  },
  {
    slug: 'dha',
    title: 'Aksara Dha',
    character: 'ꦝ',
    latin_reading: 'dha',
    content:
      'Aksara kedua belas dengan bunyi /ɖ/ berat (retrofleks: ujung lidah ditekuk ke langit-langit), berbeda dari Da dental.',
    example: 'ꦝꦝ (dhadha)',
    example_detail: 'ꦝ + ꦝ = dhadha — berarti "dada".',
  },
  {
    slug: 'ja',
    title: 'Aksara Ja',
    character: 'ꦗ',
    latin_reading: 'ja',
    content:
      'Aksara ketiga belas yang melambangkan bunyi /j/. Bagian kanannya memiliki garis miring menyilang yang sangat mudah dikenali.',
    example: 'ꦗꦮ (jawa)',
    example_detail: 'ꦗ + ꦮ = Jawa — nama suku dan pulau Jawa.',
  },
  {
    slug: 'ya',
    title: 'Aksara Ya',
    character: 'ꦪ',
    latin_reading: 'ya',
    content:
      'Aksara keempat belas untuk semivokal /y/. Memiliki tiga lengkungan atas berjajar rapi yang menyerupai gelombang.',
    example: 'ꦪꦱ (yasa)',
    example_detail: 'ꦪ + ꦱ = yasa — berarti "membuat" atau "karya".',
  },
  {
    slug: 'nya',
    title: 'Aksara Nya',
    character: 'ꦚ',
    latin_reading: 'nya',
    content:
      'Aksara kelima belas penutup baris "Pa Dha Ja Ya Nya". Melambangkan bunyi sengau palatal /ɲ/ seperti pada kata "nyata".',
    example: 'ꦚꦠ (nyata)',
    example_detail: 'ꦚ + ꦠ = nyata — berarti "nyata" atau "benar".',
  },
  {
    slug: 'ma',
    title: 'Aksara Ma',
    character: 'ꦩ',
    latin_reading: 'ma',
    content:
      'Aksara keenam belas pembuka baris terakhir "Ma Ga Ba Tha Nga" (keduanya menjadi mayat). Melambangkan konsonan /m/.',
    example: 'ꦩꦠ (mata)',
    example_detail: 'ꦩ + ꦠ = mata — indra penglihatan.',
  },
  {
    slug: 'ga',
    title: 'Aksara Ga',
    character: 'ꦒ',
    latin_reading: 'ga',
    content:
      'Aksara ketujuh belas untuk konsonan velar /g/. Berbentuk seperti huruf "m" bersudut halus dengan tiga kaki sejajar.',
    example: 'ꦒꦗꦃ (gajah)',
    example_detail: 'ꦒ + ꦗ + ꦃ = gajah — hewan gajah.',
  },
  {
    slug: 'ba',
    title: 'Aksara Ba',
    character: 'ꦧ',
    latin_reading: 'ba',
    content:
      'Aksara kedelapan belas yang melambangkan bunyi /b/. Terdiri dari satu lekukan kiri dan bagian kanan bercelah kecil di atas.',
    example: 'ꦧꦠ (bata)',
    example_detail: 'ꦧ + ꦠ = bata — batu bata.',
  },
  {
    slug: 'tha',
    title: 'Aksara Tha',
    character: 'ꦛ',
    latin_reading: 'tha',
    content:
      'Aksara kesembilan belas untuk bunyi /ʈ/ berat (retrofleks, ujung lidah ke langit-langit). Memiliki lingkaran gantung di bawah lengkungan kiri.',
    example: 'ꦛꦸꦏꦸꦭ꧀ (thukul)',
    example_detail: 'ꦛ + ꦸ + ꦏ + ꦸ + ꦭ꧀ = thukul — berarti "tumbuh".',
  },
  {
    slug: 'nga',
    title: 'Aksara Nga',
    character: 'ꦔ',
    latin_reading: 'nga',
    content:
      'Aksara kedua puluh sekaligus penutup deret Hanacaraka. Melambangkan bunyi sengau velar /ŋ/ seperti pada kata "ngopi".',
    example: 'ꦔꦫ (ngara)',
    example_detail: 'ꦔ + ꦫ = ngara — contoh suku kata terbuka dengan nga.',
  },
];

const SANDHANGAN_ITEMS = [
  {
    slug: 'wulu',
    title: 'Sandhangan Wulu',
    character: 'ꦶ',
    contextChar: 'ꦏꦶ',
    latin_reading: 'vokal i',
    groupLabel: 'Sandhangan Swara (Pengubah Vokal)',
    content:
      'Wulu berbentuk lingkaran kecil di atas aksara induk. Fungsinya mengubah bunyi vokal bawaan /a/ menjadi /i/.',
    example: 'ꦏꦶ (ki) — ꦱꦶꦠꦶ (Siti)',
    example_detail: 'Aksara Ka (ꦏ) + Wulu (ꦶ) = ꦏꦶ dibaca "ki".',
  },
  {
    slug: 'suku',
    title: 'Sandhangan Suku',
    character: 'ꦸ',
    contextChar: 'ꦏꦸ',
    latin_reading: 'vokal u',
    groupLabel: 'Sandhangan Swara (Pengubah Vokal)',
    content:
      'Suku ditulis menempel di bawah bagian kanan aksara induk. Fungsinya mengubah bunyi vokal bawaan /a/ menjadi /u/.',
    example: 'ꦏꦸ (ku) — ꦧꦸꦏꦸ (buku)',
    example_detail: 'Aksara Ka (ꦏ) + Suku (ꦸ) = ꦏꦸ dibaca "ku".',
  },
  {
    slug: 'taling',
    title: 'Sandhangan Taling',
    character: 'ꦺ',
    contextChar: 'ꦏꦺ',
    latin_reading: 'vokal e / é / è',
    groupLabel: 'Sandhangan Swara (Pengubah Vokal)',
    content:
      'Taling ditulis di sebelah kiri (mendahului) aksara induk. Fungsinya mengubah vokal /a/ menjadi bunyi /e/ taling (seperti pada kata "sate" atau "leher").',
    example: 'ꦏꦺ (ké) — ꦱꦠꦺ (saté)',
    example_detail: 'Taling (ꦺ) + Aksara Ka (ꦏ) = ꦏꦺ dibaca "ké".',
  },
  {
    slug: 'pepet',
    title: 'Sandhangan Pepet',
    character: 'ꦼ',
    contextChar: 'ꦏꦼ',
    latin_reading: 'vokal ê (pepet)',
    groupLabel: 'Sandhangan Swara (Pengubah Vokal)',
    content:
      'Pepet berbentuk lengkungan besar di atas aksara induk. Fungsinya mengubah vokal /a/ menjadi /ə/ pepet (seperti pada kata "segar" atau "kena").',
    example: 'ꦏꦼ (kê) — ꦏꦼꦤ (kêna)',
    example_detail: 'Aksara Ka (ꦏ) + Pepet (ꦼ) = ꦏꦼ dibaca "kê".',
  },
  {
    slug: 'taling-tarung',
    title: 'Sandhangan Taling Tarung',
    character: 'ꦺꦴ',
    contextChar: 'ꦏꦺꦴ',
    latin_reading: 'vokal o',
    groupLabel: 'Sandhangan Swara (Pengubah Vokal)',
    content:
      'Taling tarung mengapit aksara induk (taling di kiri, tarung di kanan). Fungsinya mengubah bunyi vokal /a/ menjadi /o/.',
    example: 'ꦏꦺꦴ (ko) — ꦏꦺꦴꦠ (kota)',
    example_detail: 'Aksara Ka (ꦏ) diapit Taling Tarung (ꦺꦴ) = ꦏꦺꦴ dibaca "ko".',
  },
  {
    slug: 'layar',
    title: 'Sandhangan Layar',
    character: 'ꦂ',
    contextChar: 'ꦏꦂ',
    latin_reading: 'penutup -r',
    groupLabel: 'Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
    content:
      'Layar ditulis miring kecil di atas aksara induk. Fungsinya menambahkan bunyi konsonan mati /-r/ di akhir suku kata.',
    example: 'ꦏꦂ (kar) — ꦥꦱꦂ (pasar)',
    example_detail: 'Aksara Ka (ꦏ) + Layar (ꦂ) = ꦏꦂ dibaca "kar".',
  },
  {
    slug: 'wignyan',
    title: 'Sandhangan Wignyan',
    character: 'ꦃ',
    contextChar: 'ꦏꦃ',
    latin_reading: 'penutup -h',
    groupLabel: 'Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
    content:
      'Wignyan ditulis di sebelah kanan aksara induk menyerupai angka delapan kecil. Fungsinya menutup suku kata dengan bunyi /-h/.',
    example: 'ꦏꦃ (kah) — ꦒꦗꦃ (gajah)',
    example_detail: 'Aksara Ka (ꦏ) + Wignyan (ꦃ) = ꦏꦃ dibaca "kah".',
  },
  {
    slug: 'cecak',
    title: 'Sandhangan Cecak',
    character: 'ꦁ',
    contextChar: 'ꦏꦁ',
    latin_reading: 'penutup -ng',
    groupLabel: 'Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
    content:
      'Cecak berbentuk titik kecil di atas aksara induk. Fungsinya menutup suku kata dengan bunyi sengau /-ng/.',
    example: 'ꦏꦁ (kang) — ꦒꦸꦤꦸꦁ (gunung)',
    example_detail: 'Aksara Ka (ꦏ) + Cecak (ꦁ) = ꦏꦁ dibaca "kang".',
  },
  {
    slug: 'pangkon',
    title: 'Sandhangan Pangkon',
    character: '꧀',
    contextChar: 'ꦏ꧀',
    latin_reading: 'pemati vokal (paten)',
    groupLabel: 'Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
    content:
      'Pangkon berfungsi mematikan vokal bawaan aksara induk (biasanya di akhir kalimat atau sebelum tanda baca) sehingga hanya tersisa bunyi konsonannya.',
    example: 'ꦏ꧀ (k) — ꦢꦭꦤ꧀ (dalan)',
    example_detail: 'Aksara Ka (ꦏ) + Pangkon (꧀) = ꦏ꧀ dibaca konsonan mati "k".',
  },
  {
    slug: 'cakra',
    title: 'Sandhangan Cakra',
    character: 'ꦿ',
    contextChar: 'ꦏꦿ',
    latin_reading: 'sisipan -ra',
    groupLabel: 'Sandhangan Wyanjana (Sisipan Konsonan)',
    content:
      'Cakra ditulis melingkari bagian bawah aksara induk. Fungsinya menyisipkan bunyi /r/ setelah konsonan utama (gugus konsonan seperti kra, pra, tra).',
    example: 'ꦏꦿ (kra) — ꦕꦏꦿ (cakra)',
    example_detail: 'Aksara Ka (ꦏ) + Cakra (ꦿ) = ꦏꦿ dibaca "kra".',
  },
  {
    slug: 'keret',
    title: 'Sandhangan Keret',
    character: 'ꦽ',
    contextChar: 'ꦏꦽ',
    latin_reading: 'sisipan -rê',
    groupLabel: 'Sandhangan Wyanjana (Sisipan Konsonan)',
    content:
      'Keret adalah bentuk cakra yang diberi lekukan penutup untuk menyisipkan bunyi /-rə/ (r + pepet). Menggantikan gabungan cakra dan pepet.',
    example: 'ꦏꦽ (krê) — ꦏꦽꦠ (krêta)',
    example_detail: 'Aksara Ka (ꦏ) + Keret (ꦽ) = ꦏꦽ dibaca "krê".',
  },
  {
    slug: 'pengkal',
    title: 'Sandhangan Pengkal',
    character: 'ꦾ',
    contextChar: 'ꦏꦾ',
    latin_reading: 'sisipan -ya',
    groupLabel: 'Sandhangan Wyanjana (Sisipan Konsonan)',
    content:
      'Pengkal ditulis di bawah dan memanjang ke kanan aksara induk. Fungsinya menyisipkan bunyi semivokal /-y-/ di antara konsonan dan vokal (kya, sya, dya).',
    example: 'ꦏꦾ (kya) — ꦏꦾꦲꦶ (kyai)',
    example_detail: 'Aksara Ka (ꦏ) + Pengkal (ꦾ) = ꦏꦾ dibaca "kya".',
  },
];

const PASANGAN_DATA = [
  ['ha', 'Ha', 'ꦲ', 'ꦏ꧀ꦲ', 'k-ha', 'Dipakai setelah konsonan mati untuk menyambung suku kata berbunyi /ha/. Ditulis di samping kanan aksara yang dipasangi.'],
  ['na', 'Na', 'ꦤ', 'ꦏ꧀ꦤ', 'k-na', 'Pasangan Na ditulis di bawah aksara sebelumnya untuk mematikan vokal aksara depan dan menggantinya dengan bunyi /na/.'],
  ['ca', 'Ca', 'ꦕ', 'ꦏ꧀ꦕ', 'k-ca', 'Pasangan Ca berada di bawah aksara induk dengan ciri khas ekor lengkung ke kanan.'],
  ['ra', 'Ra', 'ꦫ', 'ꦏ꧀ꦫ', 'k-ra', 'Pasangan Ra ditulis di bawah aksara sebelumnya dan sangat sering dipakai pada kata berklaster.'],
  ['ka', 'Ka', 'ꦏ', 'ꦏ꧀ꦏ', 'k-ka', 'Pasangan Ka ditulis di bawah aksara induk, digunakan saat konsonan mati bertemu bunyi /ka/.'],
  ['da', 'Da', 'ꦢ', 'ꦏ꧀ꦢ', 'k-da', 'Pasangan Da ditulis di bawah aksara sebelumnya. Perhatikan posisi bagian kiri yang melengkung ke dalam.'],
  ['ta', 'Ta', 'ꦠ', 'ꦏ꧀ꦠ', 'k-ta', 'Pasangan Ta ditulis di bawah aksara induk untuk menggantikan vokal sebelumnya menjadi sambungan /ta/.'],
  ['sa', 'Sa', 'ꦱ', 'ꦏ꧀ꦱ', 'k-sa', 'Pasangan Sa ditempatkan di samping kanan aksara yang dimatikan (sejajar dengan pasangan Ha dan Pa).'],
  ['wa', 'Wa', 'ꦮ', 'ꦏ꧀ꦮ', 'k-wa', 'Pasangan Wa ditulis di bawah aksara induk untuk menyambungkan konsonan mati dengan suku kata /wa/.'],
  ['la', 'La', 'ꦭ', 'ꦏ꧀ꦭ', 'k-la', 'Pasangan La berbentuk melengkung di bawah aksara induk, menyambung bunyi mati dengan /la/.'],
  ['pa', 'Pa', 'ꦥ', 'ꦏ꧀ꦥ', 'k-pa', 'Pasangan Pa ditulis di sebelah kanan aksara yang dipasangi (mirip Ha dan Sa), bukan di bawah.'],
  ['dha', 'Dha', 'ꦝ', 'ꦏ꧀ꦝ', 'k-dha', 'Pasangan Dha ditulis di bawah aksara sebelumnya untuk bunyi retrofleks /dha/.'],
  ['ja', 'Ja', 'ꦗ', 'ꦏ꧀ꦗ', 'k-ja', 'Pasangan Ja ditulis di bawah aksara induk dengan tarikan garis ke kanan bawah.'],
  ['ya', 'Ya', 'ꦪ', 'ꦏ꧀ꦪ', 'k-ya', 'Pasangan Ya ditulis di bawah aksara induk untuk menyambung suku kata berawalan /ya/.'],
  ['nya', 'Nya', 'ꦚ', 'ꦏ꧀ꦚ', 'k-nya', 'Pasangan Nya ditulis di bawah aksara induk dengan tiga lengkungan bawah khas.'],
  ['ma', 'Ma', 'ꦩ', 'ꦏ꧀ꦩ', 'k-ma', 'Pasangan Ma ditulis di bawah aksara induk. Perhatikan bagian atasnya yang menempel pada dasar aksara induk.'],
  ['ga', 'Ga', 'ꦒ', 'ꦏ꧀ꦒ', 'k-ga', 'Pasangan Ga ditulis di bawah aksara induk, bentuknya menyerupai aksara induknya dalam ukuran lebih ringkas.'],
  ['ba', 'Ba', 'ꦧ', 'ꦏ꧀ꦧ', 'k-ba', 'Pasangan Ba ditulis di bawah aksara induk untuk menyambungkan bunyi mati dengan /ba/.'],
  ['tha', 'Tha', 'ꦛ', 'ꦏ꧀ꦛ', 'k-tha', 'Pasangan Tha ditulis di bawah aksara induk untuk bunyi retrofleks /tha/.'],
  ['nga', 'Nga', 'ꦔ', 'ꦏ꧀ꦔ', 'k-nga', 'Pasangan Nga ditulis di bawah aksara induk dengan bentuk ringkas di bagian bawah.'],
];

const PASANGAN_ITEMS = PASANGAN_DATA.map(([slug, name, baseChar, pairChar, reading, note]) => ({
  slug: `pasangan-${slug}`,
  title: `Pasangan ${name}`,
  character: pairChar,
  baseCharacter: baseChar,
  latin_reading: `pasangan ${name.toLowerCase()} (${reading})`,
  content: `${note} Pada tampilan di atas, aksara Ka (ꦏ) diberi pemati lalu disambung pasangan ${name} sehingga terbaca "${reading}".`,
  example: `${pairChar} (${reading})`,
  example_detail: `Rangkaian: ꦏ (ka) + pangkon (꧀) + ${baseChar} (${name.toLowerCase()}) → ${pairChar}.`,
}));

const SWARA_ITEMS = [
  {
    slug: 'swara-a',
    title: 'Aksara Swara A',
    character: 'ꦄ',
    latin_reading: 'A (mandiri)',
    content:
      'Aksara Swara A melambangkan vokal /a/ mandiri di awal kata, khususnya untuk kata serapan asing atau nama diri agar pelafalannya jelas.',
    example: 'ꦄꦒꦸꦱ꧀ (Agus)',
    example_detail: 'ꦄ + ꦒ + ꦸ + ꦱ꧀ = Agus (penulisan nama berawalan vokal A).',
  },
  {
    slug: 'swara-i',
    title: 'Aksara Swara I',
    character: 'ꦆ',
    latin_reading: 'I (mandiri)',
    content:
      'Aksara Swara I digunakan untuk menuliskan bunyi vokal /i/ murni pada kata serapan atau istilah khusus yang tidak menggunakan aksara Ha + wulu.',
    example: 'ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦪ (Indonésia)',
    example_detail: 'ꦆ mengawali penulisan nama Indonesia dalam ragam swara.',
  },
  {
    slug: 'swara-u',
    title: 'Aksara Swara U',
    character: 'ꦈ',
    latin_reading: 'U (mandiri)',
    content:
      'Aksara Swara U melambangkan vokal /u/ mandiri. Tidak boleh diberi sandhangan swara lagi karena sudah mewakili bunyi vokal penuh.',
    example: 'ꦈꦩꦂ (Umar)',
    example_detail: 'ꦈ + ꦩ + ꦂ = Umar (contoh penulisan nama dengan Swara U).',
  },
  {
    slug: 'swara-e',
    title: 'Aksara Swara E',
    character: 'ꦌ',
    latin_reading: 'E / É (mandiri)',
    content:
      'Aksara Swara E melambangkan bunyi vokal /e/ taling mandiri pada awal kata serapan atau istilah penting.',
    example: 'ꦌꦫꦺꦴꦥꦃ (Éropah)',
    example_detail: 'ꦌ + ꦫ + ꦺꦴ + ꦥ + ꦃ = Éropah (Eropa).',
  },
  {
    slug: 'swara-o',
    title: 'Aksara Swara O',
    character: 'ꦎ',
    latin_reading: 'O (mandiri)',
    content:
      'Aksara Swara O melambangkan bunyi vokal /o/ mandiri pada awal kata serapan atau nama tokoh berawalan O.',
    example: 'ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ (Oktober)',
    example_detail: 'ꦎ mengawali penulisan bulan Oktober dalam Aksara Jawa.',
  },
];

const ANGKA_NOTES = [
  'Angka nol (0) berbentuk lingkaran kecil menyerupai huruf o. Dalam kalimat selalu diapit pada pangkat (꧇꧐꧇).',
  'Angka satu (1) mirip dengan aksara Ga yang disederhanakan. Untuk membedakannya dari huruf, gunakan tanda pada pangkat (꧇).',
  'Angka dua (2) memiliki lengkungan lembut ke kanan bawah. Diapit pada pangkat saat menuliskan bilangan di tengah teks.',
  'Angka tiga (3) memiliki bentuk tiga lekukan bersambung yang khas dan mudah dikenali dalam penanggalan Jawa.',
  'Angka empat (4) menyerupai lengkungan bertingkat terbuka ke atas/kanan.',
  'Angka lima (5) memiliki puncak melengkung dan bagian bawah terbuka ke kiri.',
  'Angka enam (6) menyerupai huruf "e" miring atau spiral sederhana.',
  'Angka tujuh (7) berbentuk seperti lengkungan naik dengan ujung menggantung di kanan.',
  'Angka delapan (8) mirip dengan aksara Pa atau Da kecil yang melengkung rapi di bagian atas.',
  'Angka sembilan (9) memiliki lekukan atas dan ekor turun ke kanan bawah, mirip aksara Ya berukuran ringkas.',
];

const ANGKA_ITEMS = Array.from({ length: 10 }, (_, n) => {
  const char = String.fromCodePoint(0xa9d0 + n);
  return {
    slug: `angka-${n}`,
    title: `Angka Jawa ${n}`,
    character: char,
    latin_reading: `${n}`,
    content: ANGKA_NOTES[n],
    example: `꧇${char}꧇ (${n})`,
    example_detail: `Penulisan dalam kalimat: ꧇${char}꧇ menggunakan tanda pada pangkat (꧇) sebagai pengapit.`,
  };
});

const MURDA_ITEMS = [
  {
    slug: 'murda-na',
    title: 'Aksara Murda Na',
    character: 'ꦟ',
    latin_reading: 'Na (Murda)',
    content:
      'Aksara Murda padanan aksara Na. Dipakai untuk menghormati penulisan nama tokoh, gelar, atau wilayah yang mengandung suku kata "na".',
    example: 'ꦟꦒꦫ (Nagara)',
    example_detail: 'ꦟ + ꦒ + ꦫ = Nagara (penggunaan Murda Na pada awal nama).',
  },
  {
    slug: 'murda-ka',
    title: 'Aksara Murda Ka',
    character: 'ꦑ',
    latin_reading: 'Ka (Murda)',
    content:
      'Aksara Murda padanan aksara Ka. Lazim dipakai pada penulisan gelar kebangsawanan seperti "Kangjeng" atau nama kota besar.',
    example: 'ꦑꦛ (Katha)',
    example_detail: 'ꦑ menggantikan ꦏ sebagai penanda huruf kehormatan.',
  },
  {
    slug: 'murda-ta',
    title: 'Aksara Murda Ta',
    character: 'ꦡ',
    latin_reading: 'Ta (Murda)',
    content:
      'Aksara Murda padanan aksara Ta. Dalam satu kata cukup digunakan satu Aksara Murda pada suku kata terdepan yang memilikinya.',
    example: 'ꦡꦩ (Tama)',
    example_detail: 'ꦡ + ꦩ = Tama (penulisan nama diri/kehormatan).',
  },
  {
    slug: 'murda-sa',
    title: 'Aksara Murda Sa',
    character: 'ꦯ',
    latin_reading: 'Sa (Murda)',
    content:
      'Aksara Murda padanan aksara Sa. Sering dijumpai pada penulisan nama kota seperti Surakarta, Surabaya, atau nama tokoh.',
    example: 'ꦯꦸꦫꦧꦪ (Surabaya)',
    example_detail: 'ꦯꦸ + ꦫ + ꦧ + ꦪ = Surabaya (Murda Sa + suku).',
  },
  {
    slug: 'murda-pa',
    title: 'Aksara Murda Pa',
    character: 'ꦦ',
    latin_reading: 'Pa (Murda)',
    content:
      'Aksara Murda padanan aksara Pa. Digunakan untuk menuliskan nama tempat, gelar, atau tokoh terhormat yang memiliki unsur "pa".',
    example: 'ꦦꦏꦸ (Paku)',
    example_detail: 'ꦦ + ꦏꦸ = Paku (contoh pada gelar Pakubuwana / Pakualam).',
  },
  {
    slug: 'murda-nya',
    title: 'Aksara Murda Nya',
    character: 'ꦘ',
    latin_reading: 'Nya (Murda)',
    content:
      'Aksara Murda padanan aksara Nya. Termasuk dalam delapan aksara murda baku pada tata tulis Aksara Jawa modern.',
    example: 'ꦘꦪꦶ (Nyai)',
    example_detail: 'ꦘ + ꦪꦶ = Nyai (gelar kehormatan tokoh perempuan Jawa).',
  },
  {
    slug: 'murda-ga',
    title: 'Aksara Murda Ga',
    character: 'ꦓ',
    latin_reading: 'Ga (Murda)',
    content:
      'Aksara Murda padanan aksara Ga. Digunakan untuk penulisan nama diri, gelar, maupun tempat resmi yang mengandung bunyi /ga/.',
    example: 'ꦓꦫꦸꦠ꧀ (Garut)',
    example_detail: 'ꦓ menggantikan ꦒ sebagai huruf kehormatan pada nama kota.',
  },
  {
    slug: 'murda-ba',
    title: 'Aksara Murda Ba',
    character: 'ꦨ',
    latin_reading: 'Ba (Murda)',
    content:
      'Aksara Murda padanan aksara Ba. Sering digunakan untuk menulis nama tokoh, gelar (Bupati), atau nama daerah seperti Bandung.',
    example: 'ꦨꦤ꧀ꦢꦸꦁ (Bandung)',
    example_detail: 'ꦨ + ꦤ꧀ꦢ + ꦸ + ꦁ = Bandung (penulisan nama kota dengan Murda Ba).',
  },
];

function buildMaterials() {
  const groups = [
    { category_id: 1, category_slug: 'nglegena', items: NGLEGENA_ITEMS },
    { category_id: 2, category_slug: 'sandhangan', items: SANDHANGAN_ITEMS },
    { category_id: 3, category_slug: 'pasangan', items: PASANGAN_ITEMS },
    { category_id: 4, category_slug: 'swara', items: SWARA_ITEMS },
    { category_id: 5, category_slug: 'angka', items: ANGKA_ITEMS },
    { category_id: 6, category_slug: 'murda', items: MURDA_ITEMS },
  ];

  const all = [];
  let globalId = 1;
  for (const group of groups) {
    group.items.forEach((item, index) => {
      all.push({
        id: globalId++,
        category_id: group.category_id,
        category_slug: group.category_slug,
        order_number: index + 1,
        ...item,
      });
    });
  }
  return all;
}

export const MATERIALS = buildMaterials();

export function getCategoryById(categoryId) {
  return CATEGORIES.find((c) => Number(c.id) === Number(categoryId));
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

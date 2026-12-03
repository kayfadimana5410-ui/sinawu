import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  GitCompareArrows,
  Languages,
  Layers,
  Lock,
  Play,
  Shuffle,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import {
  ConversionQuestion,
  GameCardQuestion,
  LineMatchingQuestion,
} from '../components/QuizInteractiveBlocks';
import { useLearning } from '../context/useLearning';
import { CONVERSION_QUESTIONS, isConversionAnswerCorrect } from '../data/conversionQuestions';
import { buildGameCardFromMaterial } from '../data/gameCardBuilder';
import { fetchQuestions, saveQuizResult } from '../services/api';

const QUIZ_LENGTH = 10;

const FORMAT_OPTIONS = [
  {
    id: 'mixed',
    label: 'Campuran Semua Tipe (Direkomendasikan)',
    desc: 'Pilihan Ganda, Game Card, Konversi Jawa → Latin, dan Menjodohkan Tarik Garis.',
  },
  { id: 'multiple_choice', label: 'Pilihan Ganda Saja', desc: '10 soal pilihan A–D.' },
  { id: 'game_card', label: 'Game Card Saja', desc: '10 kartu identifikasi & analisis aksara.' },
  { id: 'conversion', label: 'Konversi Jawa → Latin Saja', desc: '10 soal mengetik bacaan Latin.' },
  { id: 'matching', label: 'Menjodohkan (Tarik Garis) Saja', desc: '10 papan menjodohkan 4 pasang aksara.' },
];

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getDisplayChar(material) {
  if (material.category_slug === 'sandhangan' && material.contextChar) {
    return material.contextChar;
  }
  return material.character;
}

function generateMultipleChoiceFallbacks(categoryId, allMaterials, count) {
  if (count <= 0) return [];
  const catMaterials =
    categoryId !== 'all'
      ? allMaterials.filter((m) => Number(m.category_id) === Number(categoryId))
      : allMaterials;
  const pool = catMaterials.length >= 4 ? catMaterials : allMaterials;
  const generated = [];

  for (let i = 0; i < count; i++) {
    const target = pool[i % pool.length];
    const distractors = shuffleArray(pool.filter((m) => m.id !== target.id)).slice(0, 3);
    const options = shuffleArray([target, ...distractors]);
    const letters = ['A', 'B', 'C', 'D'];
    const correctIdx = options.findIndex((o) => o.id === target.id);
    generated.push({
      id: `mc-gen-${categoryId}-${target.id}-${i}`,
      type: 'multiple_choice',
      category_id: target.category_id,
      slug: target.slug,
      category_slug: target.category_slug,
      question: `Apa nama atau cara membaca karakter berikut ini?`,
      character: getDisplayChar(target),
      option_a: `${options[0]?.title} (${options[0]?.latin_reading})`,
      option_b: `${options[1]?.title} (${options[1]?.latin_reading})`,
      option_c: `${options[2]?.title} (${options[2]?.latin_reading})`,
      option_d: `${options[3]?.title} (${options[3]?.latin_reading})`,
      correct_answer: letters[correctIdx >= 0 ? correctIdx : 0],
      explanation: `${target.title} dibaca "${target.latin_reading}". ${target.content}`,
    });
  }
  return generated;
}

function buildGameCardQuestions(pool, count, categories) {
  const picked = [];
  const shuffled = shuffleArray(pool);
  for (let i = 0; i < count; i++) {
    const mat = shuffled[i % shuffled.length];
    const cat = categories.find((c) => Number(c.id) === Number(mat.category_id));
    picked.push(buildGameCardFromMaterial(mat, cat, i));
  }
  return picked;
}

function buildConversionQuestions(categoryId, pool, count) {
  const filtered =
    categoryId === 'all'
      ? CONVERSION_QUESTIONS
      : CONVERSION_QUESTIONS.filter((q) => Number(q.category_id) === Number(categoryId));

  const picked = shuffleArray(filtered)
    .slice(0, count)
    .map((q) => ({
      ...q,
      type: 'conversion',
      question: 'Konversikan rangkaian Aksara Jawa berikut ke tulisan Latin:',
    }));

  if (picked.length < count) {
    const extraPool = shuffleArray(pool);
    for (let i = 0; picked.length < count && i < extraPool.length * 2; i++) {
      const mat = extraPool[i % extraPool.length];
      const simpleReading = mat.latin_reading.split('/')[0].split('(')[0].trim();
      picked.push({
        id: `conv-mat-${mat.id}-${i}`,
        type: 'conversion',
        category_id: mat.category_id,
        character: getDisplayChar(mat),
        accepted_answers: [simpleReading, mat.latin_reading],
        display_answer: simpleReading,
        hint: `Ini adalah ${mat.title}.`,
        question: 'Tuliskan bacaan Latin dari karakter berikut:',
        explanation: `${mat.title} (${getDisplayChar(mat)}) dibaca "${simpleReading}". ${mat.content}`,
      });
    }
  }
  return picked.slice(0, count);
}

function buildMatchingQuestions(pool, allMaterials, count, categories) {
  const basePool = pool.length >= 4 ? pool : allMaterials;
  const boards = [];
  const shuffledCats = shuffleArray(categories);

  for (let i = 0; i < count; i++) {
    // Jika mode campuran semua materi, ambil 4 item dari kategori yang sama agar lebih menantang
    let boardPool = basePool;
    if (pool.length === allMaterials.length && shuffledCats.length > 0) {
      const pickedCat = shuffledCats[i % shuffledCats.length];
      const sameCat = allMaterials.filter(
        (m) => Number(m.category_id) === Number(pickedCat.id)
      );
      if (sameCat.length >= 4) {
        boardPool = sameCat;
      }
    }

    const fourItems = shuffleArray(boardPool)
      .slice(0, 4)
      .map((mat) => {
        const cat = categories.find((c) => Number(c.id) === Number(mat.category_id));
        return {
          id: mat.id,
          slug: mat.slug,
          category_slug: mat.category_slug || cat?.slug || '',
          displayChar: getDisplayChar(mat),
          title: mat.title,
          latin_reading: mat.latin_reading,
        };
      });

    boards.push({
      id: `match-${i}-${fourItems.map((x) => x.id).join('-')}`,
      type: 'matching',
      question: 'Jodohkan keempat Aksara Jawa berikut dengan bacaannya!',
      leftItems: shuffleArray(fourItems),
      rightItems: shuffleArray(fourItems),
      pairs: fourItems,
      explanation: fourItems
        .map((it) => `${it.displayChar} = ${it.title} (${it.latin_reading})`)
        .join(' · '),
    });
  }
  return boards;
}

export function KuisPage() {
  const navigate = useNavigate();
  const { categories, materials, refreshQuizHistory } = useLearning();

  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [quizFormat, setQuizFormat] = useState('mixed');
  const [phase, setPhase] = useState('setup'); // 'setup' | 'active'
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectedCategoryName = useMemo(() => {
    if (selectedCategoryId === 'all') return 'Semua Materi';
    return (
      categories.find((c) => Number(c.id) === Number(selectedCategoryId))?.name ||
      'Semua Materi'
    );
  }, [categories, selectedCategoryId]);

  const categoryPool = useMemo(() => {
    if (selectedCategoryId === 'all') return materials;
    return materials.filter((m) => Number(m.category_id) === Number(selectedCategoryId));
  }, [materials, selectedCategoryId]);

  const startQuiz = async () => {
    setStarting(true);
    const bank = await fetchQuestions(selectedCategoryId);
    const enrichMC = (raw) => {
      const cat = categories.find((c) => Number(c.id) === Number(raw.category_id));
      return {
        ...raw,
        type: 'multiple_choice',
        category_slug: raw.category_slug || cat?.slug || '',
      };
    };

    let sessionQuestions = [];

    if (quizFormat === 'multiple_choice') {
      const mc = shuffleArray(bank).slice(0, QUIZ_LENGTH).map(enrichMC);
      const fallback = generateMultipleChoiceFallbacks(
        selectedCategoryId,
        materials,
        QUIZ_LENGTH - mc.length
      );
      sessionQuestions = shuffleArray([...mc, ...fallback]);
    } else if (quizFormat === 'game_card' || quizFormat === 'flashcard') {
      sessionQuestions = buildGameCardQuestions(categoryPool, QUIZ_LENGTH, categories);
    } else if (quizFormat === 'conversion') {
      sessionQuestions = buildConversionQuestions(selectedCategoryId, categoryPool, QUIZ_LENGTH);
    } else if (quizFormat === 'matching') {
      sessionQuestions = buildMatchingQuestions(
        categoryPool,
        materials,
        QUIZ_LENGTH,
        categories
      );
    } else {
      // Campuran 4 Tipe: 4 Pilihan Ganda + 2 Game Card + 2 Konversi + 2 Menjodohkan = 10 soal
      const mcPicked = shuffleArray(bank).slice(0, 4).map(enrichMC);
      const mcFallback = generateMultipleChoiceFallbacks(
        selectedCategoryId,
        materials,
        4 - mcPicked.length
      );
      const gcPicked = buildGameCardQuestions(categoryPool, 2, categories);
      const convPicked = buildConversionQuestions(selectedCategoryId, categoryPool, 2);
      const matchPicked = buildMatchingQuestions(categoryPool, materials, 2, categories);

      sessionQuestions = shuffleArray([
        ...mcPicked,
        ...mcFallback,
        ...gcPicked,
        ...convPicked,
        ...matchPicked,
      ]).slice(0, QUIZ_LENGTH);
    }

    setQuestions(sessionQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setPhase('active');
    setStarting(false);
  };

  const lockCurrentAnswer = (value) => {
    if (answers[currentIndex] !== undefined) return;
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: value,
    }));
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  const handleFinishQuiz = async () => {
    if (!allAnswered || submitting) return;
    setSubmitting(true);

    let correctCount = 0;
    const reviewItems = questions.map((q, idx) => {
      const userAnswer = answers[idx];
      let isCorrect = false;

      if (q.type === 'multiple_choice') {
        isCorrect = userAnswer === q.correct_answer;
      } else if (q.type === 'game_card') {
        isCorrect = Boolean(userAnswer?.isCorrect);
      } else if (q.type === 'flashcard') {
        isCorrect = userAnswer === 'remembered';
      } else if (q.type === 'conversion') {
        isCorrect = isConversionAnswerCorrect(userAnswer, q.accepted_answers);
      } else if (q.type === 'matching') {
        const map = userAnswer || {};
        isCorrect = q.pairs.every((p) => String(map[String(p.id)]) === String(p.id));
      }

      if (isCorrect) correctCount += 1;
      return {
        ...q,
        userAnswer,
        isCorrect,
      };
    });

    const wrongCount = questions.length - correctCount;
    const score = Math.round((correctCount / questions.length) * 100);

    const saved = await saveQuizResult({
      score,
      correct_answers: correctCount,
      wrong_answers: wrongCount,
      category_name: selectedCategoryName,
      total_questions: questions.length,
    });

    await refreshQuizHistory();

    const resultPayload = {
      result: saved,
      score,
      correctCount,
      wrongCount,
      totalQuestions: questions.length,
      categoryName: selectedCategoryName,
      reviewItems,
    };

    sessionStorage.setItem('sinawu_last_quiz_result', JSON.stringify(resultPayload));
    setSubmitting(false);
    navigate('/hasil-kuis', { state: resultPayload });
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <ManuscriptFrame className="p-6 sm:p-10">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-xs font-semibold uppercase tracking-[0.18em] text-[#674634]">
                <FileCheck2 className="w-4 h-4 text-[#B18A58]" />
                <span>Evaluasi Pembelajaran</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
                Kuis Aksara Jawa SINAWU
              </h1>
              <p className="text-sm sm:text-base text-[#674634]">
                Uji kemampuanmu lewat 4 bentuk soal interaktif: Pilihan Ganda, Game Card, Konversi
                Jawa → Latin, dan Menjodohkan Tarik Garis.
              </p>
            </div>

            {/* Ragam Bentuk Soal */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3 text-center">
                <FileCheck2 className="w-4 h-4 text-[#B18A58] mx-auto mb-1" />
                <span className="text-xs font-semibold text-[#35251E] block">Pilihan Ganda</span>
              </div>
              <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3 text-center">
                <Layers className="w-4 h-4 text-[#B18A58] mx-auto mb-1" />
                <span className="text-xs font-semibold text-[#35251E] block">Game Card</span>
              </div>
              <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3 text-center">
                <Languages className="w-4 h-4 text-[#B18A58] mx-auto mb-1" />
                <span className="text-xs font-semibold text-[#35251E] block">Konversi Latin</span>
              </div>
              <div className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-3 text-center">
                <GitCompareArrows className="w-4 h-4 text-[#B18A58] mx-auto mb-1" />
                <span className="text-xs font-semibold text-[#35251E] block">Tarik Garis</span>
              </div>
            </div>

            {/* Pilih Topik & Format Soal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="quiz-category"
                  className="block text-sm font-semibold text-[#35251E]"
                >
                  Pilih Materi Kuis:
                </label>
                <select
                  id="quiz-category"
                  value={selectedCategoryId}
                  onChange={(e) => setSelectedCategoryId(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/60 text-sm font-medium text-[#35251E] focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                >
                  <option value="all">Campuran Semua Materi</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={String(cat.id)}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="quiz-format"
                  className="block text-sm font-semibold text-[#35251E]"
                >
                  Bentuk Soal Kuis:
                </label>
                <select
                  id="quiz-format"
                  value={quizFormat}
                  onChange={(e) => setQuizFormat(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/60 text-sm font-medium text-[#35251E] focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                >
                  {FORMAT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-[#E8D9BE]/55 border border-[#DECBB0] px-4 py-3 text-xs sm:text-sm text-[#674634] flex items-center justify-center gap-2 text-center">
              <Shuffle className="w-4 h-4 text-[#B18A58] shrink-0" />
              <span>
                10 soal acak per sesi · Setiap jawaban dikunci 1× sebelum lanjut ke hasil akhir.
              </span>
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                disabled={starting}
                onClick={startQuiz}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#35251E] text-[#F8F2E8] font-semibold text-base shadow-md hover:bg-[#674634] transition-all cursor-pointer disabled:opacity-60"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{starting ? 'Menyiapkan Soal...' : 'Mulai Kuis Sekarang'}</span>
              </button>
            </div>
          </div>
        </ManuscriptFrame>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const lockedAnswer = answers[currentIndex];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Top Bar */}
      <div className="manuscript-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B18A58] block">
            {selectedCategoryName}
          </span>
          <h1 className="font-display font-bold text-lg sm:text-xl text-[#35251E]">
            Soal {currentIndex + 1} dari {questions.length}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm font-medium text-[#674634]">
            Terjawab: <strong className="text-[#35251E]">{answeredCount}</strong>/{questions.length}
          </span>
          <div className="w-28 h-2.5 rounded-full bg-[#E8D9BE] overflow-hidden">
            <div
              className="h-full bg-[#35251E] transition-all"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Soal Aktif */}
        <div className="lg:col-span-8">
          <ManuscriptFrame className="p-3.5 sm:p-8 space-y-6">
            {currentQ.type === 'multiple_choice' && (
              <>
                <div className="space-y-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E8D9BE]/80 text-[#674634] text-xs font-semibold">
                    Pilihan Ganda
                  </span>
                  <p className="font-display font-semibold text-base sm:text-lg text-[#35251E]">
                    {currentQ.question}
                  </p>

                  {currentQ.character && (
                    <div className="inline-flex items-center justify-center rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] px-10 py-5">
                      <AksaraGlyph
                        character={currentQ.character}
                        slug={currentQ.slug || ''}
                        categorySlug={currentQ.category_slug || ''}
                        title={`Karakter soal ${currentIndex + 1}`}
                        size="lg"
                        className="text-[#35251E]"
                      />
                    </div>
                  )}
                </div>

                {(() => {
                  const isAksaraOptions = [
                    currentQ.option_a,
                    currentQ.option_b,
                    currentQ.option_c,
                    currentQ.option_d,
                  ].every((opt) => /[\uA980-\uA9DF]/.test(String(opt || '')));

                  return (
                    <div
                      className={
                        isAksaraOptions ? 'grid grid-cols-2 gap-3' : 'space-y-3'
                      }
                    >
                      {[
                        { letter: 'A', text: currentQ.option_a },
                        { letter: 'B', text: currentQ.option_b },
                        { letter: 'C', text: currentQ.option_c },
                        { letter: 'D', text: currentQ.option_d },
                      ].map(({ letter, text }) => {
                        const isChosen = lockedAnswer === letter;
                        const isLocked = Boolean(lockedAnswer);
                        const matMatch = isAksaraOptions
                          ? materials.find(
                              (m) =>
                                m.character === text &&
                                m.category_slug === 'nglegena'
                            )
                          : null;

                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={isLocked}
                            onClick={() => lockCurrentAnswer(letter)}
                            className={`w-full text-left rounded-xl border px-4 py-3.5 flex items-center justify-between gap-3 transition-all ${
                              isChosen
                                ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] shadow-sm'
                                : isLocked
                                ? 'bg-[#F8F2E8]/60 text-[#674634] border-[#DECBB0] opacity-70 cursor-not-allowed'
                                : 'bg-[#FFFBF4] text-[#35251E] border-[#DECBB0] hover:border-[#B18A58] hover:bg-[#F8F2E8] cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                                  isChosen
                                    ? 'bg-[#B18A58] text-[#35251E]'
                                    : 'bg-[#E8D9BE]/80 text-[#35251E]'
                                }`}
                              >
                                {letter}
                              </span>
                              {isAksaraOptions ? (
                                <div className="rounded-lg bg-[#F8F2E8] p-1 text-[#35251E]">
                                  <AksaraGlyph
                                    character={text}
                                    slug={matMatch?.slug || ''}
                                    categorySlug={matMatch ? 'nglegena' : ''}
                                    title={`Pilihan ${letter}`}
                                    size="sm"
                                  />
                                </div>
                              ) : (
                                <span className="text-sm sm:text-base font-medium">{text}</span>
                              )}
                            </div>

                            {isChosen && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8D9BE]">
                                <Lock className="w-3.5 h-3.5" />
                                <span className={isAksaraOptions ? 'hidden sm:inline' : ''}>
                                  Terkunci
                                </span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}
              </>
            )}

            {currentQ.type === 'game_card' && (
              <GameCardQuestion
                key={currentQ.id || currentIndex}
                question={currentQ}
                lockedAnswer={lockedAnswer}
                onLockAnswer={lockCurrentAnswer}
              />
            )}

            {currentQ.type === 'conversion' && (
              <ConversionQuestion
                key={currentQ.id || currentIndex}
                question={currentQ}
                lockedAnswer={lockedAnswer}
                onLockAnswer={lockCurrentAnswer}
              />
            )}

            {currentQ.type === 'matching' && (
              <LineMatchingQuestion
                key={currentQ.id || currentIndex}
                question={currentQ}
                lockedAnswer={lockedAnswer}
                onLockAnswer={lockCurrentAnswer}
              />
            )}

            {/* Navigasi Soal */}
            <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#E8D9BE]">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DECBB0] bg-[#FFFBF4] text-sm font-semibold text-[#35251E] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered || submitting}
                  onClick={handleFinishQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B18A58] text-[#FFFBF4] text-sm font-semibold hover:bg-[#674634] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{submitting ? 'Menghitung...' : 'Selesai & Lihat Hasil'}</span>
                </button>
              )}
            </div>
          </ManuscriptFrame>
        </div>

        {/* Panel Navigasi Nomor 1-10 */}
        <aside className="lg:col-span-4 manuscript-card rounded-2xl p-5 space-y-4">
          <h2 className="font-display font-bold text-sm text-[#35251E] uppercase tracking-wider">
            Navigasi Pertanyaan
          </h2>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isDone = answers[idx] !== undefined;
              return (
                <button
                  key={q.id || idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-xl font-display font-semibold text-sm transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-[#35251E] text-[#F8F2E8] border-[#35251E] ring-2 ring-[#B18A58]'
                      : isDone
                      ? 'bg-[#E8D9BE] text-[#35251E] border-[#B18A58]'
                      : 'bg-[#FFFBF4] text-[#674634] border-[#DECBB0] hover:border-[#B18A58]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#674634] space-y-1.5 pt-2 border-t border-[#E8D9BE]">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#35251E] inline-block" />
              <span>Soal sedang dibuka</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#E8D9BE] border border-[#B18A58] inline-block" />
              <span>Sudah dijawab & terkunci</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#FFFBF4] border border-[#DECBB0] inline-block" />
              <span>Belum dijawab</span>
            </div>
          </div>

          {allAnswered && (
            <button
              type="button"
              disabled={submitting}
              onClick={handleFinishQuiz}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-[#B18A58]" />
              <span>{submitting ? 'Menyimpan Hasil...' : 'Kumpulkan Jawaban Kuis'}</span>
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

-- SINAWU — Database Schema (PostgreSQL / Supabase)
-- Mengacu pada PRD v1.0 Bagian 7 (Database Requirements)

-- 1. Tabel Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Materials
CREATE TABLE IF NOT EXISTS public.materials (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  character TEXT NOT NULL,
  latin_reading TEXT NOT NULL,
  example TEXT NOT NULL,
  order_number INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_materials_category_order
  ON public.materials (category_id, order_number);

-- 3. Tabel Questions
CREATE TABLE IF NOT EXISTS public.questions (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  character TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer CHAR(1) NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
  explanation TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_questions_category
  ON public.questions (category_id);

-- 4. Tabel Quiz Results
CREATE TABLE IF NOT EXISTS public.quiz_results (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  correct_answers INTEGER NOT NULL CHECK (correct_answers >= 0),
  wrong_answers INTEGER NOT NULL CHECK (wrong_answers >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_results_user_created
  ON public.quiz_results (user_id, created_at DESC);

-- 5. Tabel User Progress (sinkronisasi materi selesai dipelajari per akun)
CREATE TABLE IF NOT EXISTS public.user_progress (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  material_id BIGINT NOT NULL REFERENCES public.materials(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, material_id)
);

CREATE INDEX IF NOT EXISTS idx_user_progress_user
  ON public.user_progress (user_id);

-- === Row Level Security (RLS) ===
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- Materi dan soal bersifat publik untuk dibaca oleh pelajar
CREATE POLICY "Public read categories"
  ON public.categories FOR SELECT USING (true);

CREATE POLICY "Public read materials"
  ON public.materials FOR SELECT USING (true);

CREATE POLICY "Public read questions"
  ON public.questions FOR SELECT USING (true);

-- Quiz results: pelajar dapat menyimpan & membaca riwayatnya (atau hubungkan ke auth.uid() saat login aktif)
CREATE POLICY "Insert quiz results"
  ON public.quiz_results FOR INSERT WITH CHECK (true);

CREATE POLICY "Read quiz results"
  ON public.quiz_results FOR SELECT USING (true);

-- User progress: sinkronisasi daftar materi selesai per akun
DROP POLICY IF EXISTS "Read user progress" ON public.user_progress;
CREATE POLICY "Read user progress"
  ON public.user_progress FOR SELECT USING (true);

DROP POLICY IF EXISTS "Insert user progress" ON public.user_progress;
CREATE POLICY "Insert user progress"
  ON public.user_progress FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Update user progress" ON public.user_progress;
CREATE POLICY "Update user progress"
  ON public.user_progress FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Delete user progress" ON public.user_progress;
CREATE POLICY "Delete user progress"
  ON public.user_progress FOR DELETE USING (true);

-- Izin akses schema, tabel, dan sequence untuk role anon & authenticated (wajib untuk Supabase REST API)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.categories, public.materials, public.questions TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quiz_results, public.user_progress TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

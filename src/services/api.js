import { CATEGORIES, MATERIALS } from '../data/aksaraCatalog';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';

const RAW_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/^["']|["']$/g, '');
const SUPABASE_URL = RAW_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '')
  .trim()
  .replace(/^["']|["']$/g, '');

export const isSupabaseConfigured = () =>
  Boolean(
    SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_URL.includes('your-project-id') &&
      !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
  );

function getHeaders(extra = {}) {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    'Content-Type': 'application/json',
    ...extra,
  };
  // Legacy anon key berbentuk JWT (eyJ...) memerlukan header Authorization Bearer
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }
  return headers;
}

// LocalStorage keys for MVP progress & fallback persistence
const PROGRESS_STORAGE_KEY = 'sinawu_learned_materials_v1';
const QUIZ_HISTORY_KEY = 'sinawu_quiz_results_v1';
const SESSION_USER_KEY = 'sinawu_guest_user_id_v1';
const ACTIVE_AUTH_SESSION_KEY = 'sinawu_active_session_v1';

export function getActiveUserId() {
  try {
    const raw = localStorage.getItem(ACTIVE_AUTH_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.id) return parsed.id;
    }
  } catch {
    // fallback to guest id
  }
  return getLocalUserId();
}

function getUserScopedKey(baseKey) {
  try {
    const raw = localStorage.getItem(ACTIVE_AUTH_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.id) return `${baseKey}_${parsed.id}`;
    }
  } catch {
    // fallback to guest key
  }
  return baseKey;
}

export function getLocalUserId() {
  let id = localStorage.getItem(SESSION_USER_KEY);
  if (!id) {
    id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `sinawu-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(SESSION_USER_KEY, id);
  }
  return id;
}

// === REST API Endpoints (PRD Section 8) ===

/**
 * GET /categories — mengambil kategori materi
 */
export async function fetchCategories() {
  if (isSupabaseConfigured()) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/categories?select=*&order=id.asc`, {
        headers: getHeaders(),
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          // Merge visual metadata (slug, sampleChar, subtitle) from local catalog if absent in DB
          return rows.map((row) => {
            const localMatch =
              CATEGORIES.find((c) => c.id === row.id || c.name === row.name) || {};
            return { ...localMatch, ...row };
          });
        }
      }
    } catch {
      // Fallback to curated catalog
    }
  }
  return CATEGORIES;
}

/**
 * GET /materials — mengambil daftar materi
 */
export async function fetchMaterials(categoryId = null) {
  if (isSupabaseConfigured()) {
    try {
      const query = categoryId
        ? `category_id=eq.${encodeURIComponent(categoryId)}&order=order_number.asc`
        : 'order=category_id.asc,order_number.asc';
      const res = await fetch(`${SUPABASE_URL}/rest/v1/materials?select=*&${query}`, {
        headers: getHeaders(),
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map((row) => {
            const localMatch =
              MATERIALS.find(
                (m) =>
                  m.id === row.id ||
                  (m.category_id === row.category_id && m.order_number === row.order_number)
              ) || {};
            return { ...localMatch, ...row };
          });
        }
      }
    } catch {
      // Fallback to curated catalog
    }
  }
  if (categoryId) {
    return MATERIALS.filter((m) => Number(m.category_id) === Number(categoryId));
  }
  return MATERIALS;
}

/**
 * GET /materials?id=eq.{id} — mengambil detail materi
 */
export async function fetchMaterialById(id) {
  if (isSupabaseConfigured()) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/materials?id=eq.${encodeURIComponent(id)}&select=*`,
        { headers: getHeaders() }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          const row = rows[0];
          const localMatch = MATERIALS.find((m) => Number(m.id) === Number(row.id)) || {};
          return { ...localMatch, ...row };
        }
      }
    } catch {
      // Fallback to curated catalog
    }
  }
  return MATERIALS.find((m) => Number(m.id) === Number(id) || m.slug === String(id)) || null;
}

/**
 * GET /questions — mengambil soal kuis
 */
export async function fetchQuestions(categoryId = null) {
  if (isSupabaseConfigured()) {
    try {
      const filter = categoryId ? `&category_id=eq.${encodeURIComponent(categoryId)}` : '';
      const res = await fetch(`${SUPABASE_URL}/rest/v1/questions?select=*${filter}&order=id.asc`, {
        headers: getHeaders(),
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map((row) => {
            const localMatch = QUIZ_QUESTIONS.find((q) => Number(q.id) === Number(row.id)) || {};
            return { ...localMatch, ...row };
          });
        }
      }
    } catch {
      // Fallback to curated bank
    }
  }
  if (categoryId && categoryId !== 'all') {
    return QUIZ_QUESTIONS.filter((q) => Number(q.category_id) === Number(categoryId));
  }
  return QUIZ_QUESTIONS;
}

/**
 * POST /quiz_results — menyimpan hasil kuis
 */
export async function saveQuizResult(payload) {
  const userId = getActiveUserId();
  const record = {
    id: `local-${Date.now()}`,
    user_id: userId,
    score: payload.score,
    correct_answers: payload.correct_answers,
    wrong_answers: payload.wrong_answers,
    category_name: payload.category_name || 'Semua Materi',
    total_questions: payload.total_questions || 10,
    created_at: new Date().toISOString(),
    synced: false,
  };

  if (isSupabaseConfigured()) {
    try {
      const dbPayload = {
        user_id: userId,
        score: payload.score,
        correct_answers: payload.correct_answers,
        wrong_answers: payload.wrong_answers,
      };
      const res = await fetch(`${SUPABASE_URL}/rest/v1/quiz_results`, {
        method: 'POST',
        headers: getHeaders({ Prefer: 'return=representation' }),
        body: JSON.stringify(dbPayload),
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          record.id = rows[0].id;
          record.created_at = rows[0].created_at || record.created_at;
          record.synced = true;
        }
      }
    } catch {
      // Saved locally below
    }
  }

  const existing = getLocalQuizHistory();
  const next = [record, ...existing].slice(0, 50);
  localStorage.setItem(getUserScopedKey(QUIZ_HISTORY_KEY), JSON.stringify(next));
  return record;
}

/**
 * GET /quiz_results — mengambil riwayat hasil kuis
 */
export async function fetchQuizResults() {
  const localHistory = getLocalQuizHistory();
  if (isSupabaseConfigured()) {
    try {
      const userId = getActiveUserId();
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/quiz_results?user_id=eq.${encodeURIComponent(userId)}&select=*&order=created_at.desc`,
        { headers: getHeaders() }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          // Merge remote records with any enriched local metadata
          const byId = new Map(localHistory.map((item) => [String(item.id), item]));
          return rows.map((row) => ({
            ...(byId.get(String(row.id)) || {}),
            ...row,
            synced: true,
          }));
        }
      }
    } catch {
      // Fallback to local history
    }
  }
  return localHistory;
}

export function getLocalQuizHistory() {
  try {
    const raw = localStorage.getItem(getUserScopedKey(QUIZ_HISTORY_KEY));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearLocalQuizHistory() {
  localStorage.removeItem(getUserScopedKey(QUIZ_HISTORY_KEY));
}

// === Learned Material Progress (Local Storage + Supabase user_progress sync) ===

export function getLearnedMaterialIds() {
  try {
    const raw = localStorage.getItem(getUserScopedKey(PROGRESS_STORAGE_KEY));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

export async function fetchLearnedMaterialIds() {
  const localIds = getLearnedMaterialIds();
  if (isSupabaseConfigured()) {
    try {
      const userId = getActiveUserId();
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(userId)}&select=material_id`,
        { headers: getHeaders() }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          const remoteIds = rows.map((r) => Number(r.material_id));
          const merged = Array.from(new Set([...localIds, ...remoteIds]));
          localStorage.setItem(getUserScopedKey(PROGRESS_STORAGE_KEY), JSON.stringify(merged));
          return merged;
        }
      }
    } catch {
      // Fallback to local
    }
  }
  return localIds;
}

async function syncMaterialProgressRemote(materialId, learned) {
  if (!isSupabaseConfigured()) return;
  const userId = getActiveUserId();
  try {
    if (learned) {
      await fetch(`${SUPABASE_URL}/rest/v1/user_progress`, {
        method: 'POST',
        headers: getHeaders({ Prefer: 'resolution=ignore-duplicates' }),
        body: JSON.stringify({ user_id: userId, material_id: Number(materialId) }),
      });
    } else {
      await fetch(
        `${SUPABASE_URL}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(
          userId
        )}&material_id=eq.${encodeURIComponent(materialId)}`,
        {
          method: 'DELETE',
          headers: getHeaders(),
        }
      );
    }
  } catch {
    // Keep local progress if offline
  }
}

export function toggleMaterialLearned(materialId) {
  const numId = Number(materialId);
  const current = new Set(getLearnedMaterialIds());
  const willBeLearned = !current.has(numId);
  if (willBeLearned) {
    current.add(numId);
  } else {
    current.delete(numId);
  }
  const updated = Array.from(current);
  localStorage.setItem(getUserScopedKey(PROGRESS_STORAGE_KEY), JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('sinawu:progress-updated', { detail: updated }));
  void syncMaterialProgressRemote(numId, willBeLearned);
  return updated;
}

export function markMaterialLearned(materialId, learned = true) {
  const numId = Number(materialId);
  const current = new Set(getLearnedMaterialIds());
  if (learned) {
    current.add(numId);
  } else {
    current.delete(numId);
  }
  const updated = Array.from(current);
  localStorage.setItem(getUserScopedKey(PROGRESS_STORAGE_KEY), JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('sinawu:progress-updated', { detail: updated }));
  void syncMaterialProgressRemote(numId, learned);
  return updated;
}

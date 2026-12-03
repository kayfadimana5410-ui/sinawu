import { CATEGORIES, MATERIALS } from '../data/aksaraCatalog';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { getSupabaseClient, isSupabaseConfigured } from './supabaseClient';

export { isSupabaseConfigured };

// LocalStorage keys for fallback & per-user cache
const PROGRESS_STORAGE_KEY = 'sinawu_learned_materials_v1';
const QUIZ_HISTORY_KEY = 'sinawu_quiz_results_v1';
const SESSION_USER_KEY = 'sinawu_guest_user_id_v1';
const ACTIVE_AUTH_SESSION_KEY = 'sinawu_active_session_v1';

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

export function getActiveUserId(explicitUserId = null) {
  if (explicitUserId) return explicitUserId;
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

async function resolveActiveUserId(explicitUserId = null) {
  if (explicitUserId) return explicitUserId;
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data } = await client.auth.getSession();
      if (data?.session?.user?.id) {
        return data.session.user.id;
      }
    } catch {
      // fallback below
    }
  }
  return getActiveUserId();
}

function getUserScopedKey(baseKey, explicitUserId = null) {
  const uid = explicitUserId || getActiveUserIdOrNull();
  if (uid) return `${baseKey}_${uid}`;
  return baseKey;
}

function getActiveUserIdOrNull() {
  try {
    const raw = localStorage.getItem(ACTIVE_AUTH_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.id) return parsed.id;
    }
  } catch {
    // ignore
  }
  return null;
}

// === REST API Endpoints (PRD Section 8) via Supabase Client + Fallback ===

/**
 * GET /categories — mengambil kategori materi
 */
export async function fetchCategories() {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('categories')
        .select('*')
        .order('id', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row) => {
          const localMatch =
            CATEGORIES.find((c) => c.id === row.id || c.name === row.name) || {};
          return { ...localMatch, ...row };
        });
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
  const client = getSupabaseClient();
  if (client) {
    try {
      let query = client.from('materials').select('*');
      if (categoryId && categoryId !== 'all') {
        query = query
          .eq('category_id', Number(categoryId))
          .order('order_number', { ascending: true });
      } else {
        query = query
          .order('category_id', { ascending: true })
          .order('order_number', { ascending: true });
      }
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row) => {
          const localMatch =
            MATERIALS.find(
              (m) =>
                m.id === row.id ||
                (m.category_id === row.category_id && m.order_number === row.order_number)
            ) || {};
          return { ...localMatch, ...row };
        });
      }
    } catch {
      // Fallback to curated catalog
    }
  }
  if (categoryId && categoryId !== 'all') {
    return MATERIALS.filter((m) => Number(m.category_id) === Number(categoryId));
  }
  return MATERIALS;
}

/**
 * GET /materials?id=eq.{id} — mengambil detail materi
 */
export async function fetchMaterialById(id) {
  const client = getSupabaseClient();
  if (client && !Number.isNaN(Number(id))) {
    try {
      const { data, error } = await client
        .from('materials')
        .select('*')
        .eq('id', Number(id))
        .limit(1);
      if (!error && Array.isArray(data) && data.length > 0) {
        const row = data[0];
        const localMatch = MATERIALS.find((m) => Number(m.id) === Number(row.id)) || {};
        return { ...localMatch, ...row };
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
  const client = getSupabaseClient();
  if (client) {
    try {
      let query = client.from('questions').select('*').order('id', { ascending: true });
      if (categoryId && categoryId !== 'all') {
        query = query.eq('category_id', Number(categoryId));
      }
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row) => {
          const localMatch = QUIZ_QUESTIONS.find((q) => Number(q.id) === Number(row.id)) || {};
          return { ...localMatch, ...row };
        });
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
export async function saveQuizResult(payload, explicitUserId = null) {
  const userId = await resolveActiveUserId(explicitUserId);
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

  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('quiz_results')
        .insert({
          user_id: String(userId),
          score: payload.score,
          correct_answers: payload.correct_answers,
          wrong_answers: payload.wrong_answers,
        })
        .select()
        .single();
      if (!error && data) {
        record.id = data.id;
        record.created_at = data.created_at || record.created_at;
        record.synced = true;
      } else if (error) {
        console.warn('Gagal menyimpan quiz_results ke Supabase:', error.message);
      }
    } catch (err) {
      console.warn('Error koneksi saat menyimpan quiz_results:', err);
    }
  }

  const existing = getLocalQuizHistory(userId);
  const next = [record, ...existing].slice(0, 50);
  localStorage.setItem(getUserScopedKey(QUIZ_HISTORY_KEY, userId), JSON.stringify(next));
  return record;
}

/**
 * GET /quiz_results — mengambil riwayat hasil kuis
 */
// Status diagnostik sinkronisasi terakhir untuk ditampilkan di UI jika ada error
let lastSyncDiagnostics = {
  mode: isSupabaseConfigured() ? 'supabase' : 'local',
  userId: '',
  progressError: '',
  quizError: '',
  lastSyncedAt: '',
};

export function getSyncDiagnostics() {
  return { ...lastSyncDiagnostics };
}

export async function fetchQuizResults(explicitUserId = null) {
  const userId = await resolveActiveUserId(explicitUserId);
  const localHistory = getLocalQuizHistory(userId);
  const client = getSupabaseClient();
  if (client) {
    lastSyncDiagnostics.mode = 'supabase';
    lastSyncDiagnostics.userId = String(userId);
    try {
      // Jika ada riwayat kuis lokal yang belum tersinkron, dorong ke Supabase dulu
      const unsyncedLocal = localHistory.filter((item) => item && item.synced === false);
      if (unsyncedLocal.length > 0) {
        const { error: pushErr } = await client.from('quiz_results').insert(
          unsyncedLocal.map((item) => ({
            user_id: String(userId),
            score: Number(item.score) || 0,
            correct_answers: Number(item.correct_answers) || 0,
            wrong_answers: Number(item.wrong_answers) || 0,
          }))
        );
        if (pushErr) {
          lastSyncDiagnostics.quizError = `Gagal kirim quiz lokal: ${pushErr.message}`;
        }
      }

      const { data, error } = await client
        .from('quiz_results')
        .select('*')
        .eq('user_id', String(userId))
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(data)) {
        lastSyncDiagnostics.quizError = '';
        lastSyncDiagnostics.lastSyncedAt = new Date().toISOString();
        const byId = new Map(localHistory.map((item) => [String(item.id), item]));
        const mergedRemote = data.map((row) => ({
          ...(byId.get(String(row.id)) || {}),
          ...row,
          synced: true,
        }));
        localStorage.setItem(
          getUserScopedKey(QUIZ_HISTORY_KEY, userId),
          JSON.stringify(mergedRemote)
        );
        return mergedRemote;
      }
      if (error) {
        lastSyncDiagnostics.quizError = error.message;
        console.warn('Gagal mengambil quiz_results dari Supabase:', error.message);
      }
    } catch (err) {
      lastSyncDiagnostics.quizError = err?.message || 'Gagal koneksi ke quiz_results';
    }
  }
  return localHistory;
}

export function getLocalQuizHistory(explicitUserId = null) {
  try {
    const raw = localStorage.getItem(getUserScopedKey(QUIZ_HISTORY_KEY, explicitUserId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearLocalQuizHistory(explicitUserId = null) {
  localStorage.removeItem(getUserScopedKey(QUIZ_HISTORY_KEY, explicitUserId));
}

// === Learned Material Progress (Local Storage + Supabase user_progress sync) ===

export function getLearnedMaterialIds(explicitUserId = null) {
  try {
    const raw = localStorage.getItem(getUserScopedKey(PROGRESS_STORAGE_KEY, explicitUserId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

export async function fetchLearnedMaterialIds(explicitUserId = null) {
  const userId = await resolveActiveUserId(explicitUserId);
  const localIds = getLearnedMaterialIds(userId);
  const client = getSupabaseClient();
  if (client) {
    lastSyncDiagnostics.mode = 'supabase';
    lastSyncDiagnostics.userId = String(userId);
    try {
      const { data, error } = await client
        .from('user_progress')
        .select('material_id')
        .eq('user_id', String(userId));
      if (!error && Array.isArray(data)) {
        const remoteIds = data.map((r) => Number(r.material_id));
        const remoteSet = new Set(remoteIds);
        const missingRemote = localIds.filter((id) => !remoteSet.has(id));
        if (missingRemote.length > 0) {
          const { error: upsertErr } = await client.from('user_progress').upsert(
            missingRemote.map((mid) => ({
              user_id: String(userId),
              material_id: mid,
            })),
            { onConflict: 'user_id,material_id', ignoreDuplicates: true }
          );
          if (upsertErr) {
            lastSyncDiagnostics.progressError = `Gagal simpan ke user_progress: ${upsertErr.message}`;
          } else {
            lastSyncDiagnostics.progressError = '';
          }
        } else {
          lastSyncDiagnostics.progressError = '';
        }
        lastSyncDiagnostics.lastSyncedAt = new Date().toISOString();
        const merged = Array.from(new Set([...localIds, ...remoteIds]));
        localStorage.setItem(
          getUserScopedKey(PROGRESS_STORAGE_KEY, userId),
          JSON.stringify(merged)
        );
        return merged;
      }
      if (error) {
        lastSyncDiagnostics.progressError = error.message;
        console.warn('Gagal sinkronisasi user_progress dari Supabase:', error.message);
      }
    } catch (err) {
      lastSyncDiagnostics.progressError = err?.message || 'Gagal koneksi ke user_progress';
    }
  }
  return localIds;
}

async function syncMaterialProgressRemote(materialId, learned, explicitUserId = null) {
  const client = getSupabaseClient();
  if (!client) return;
  const userId = await resolveActiveUserId(explicitUserId);
  try {
    if (learned) {
      const { error } = await client.from('user_progress').upsert(
        { user_id: String(userId), material_id: Number(materialId) },
        { onConflict: 'user_id,material_id', ignoreDuplicates: true }
      );
      if (error) {
        console.warn('Gagal menyimpan user_progress ke Supabase:', error.message);
      }
    } else {
      const { error } = await client
        .from('user_progress')
        .delete()
        .eq('user_id', String(userId))
        .eq('material_id', Number(materialId));
      if (error) {
        console.warn('Gagal menghapus user_progress di Supabase:', error.message);
      }
    }
  } catch (err) {
    console.warn('Error koneksi saat sinkronisasi user_progress:', err);
  }
}

export function toggleMaterialLearned(materialId, explicitUserId = null) {
  const numId = Number(materialId);
  const uid = explicitUserId || getActiveUserIdOrNull();
  const current = new Set(getLearnedMaterialIds(uid));
  const willBeLearned = !current.has(numId);
  if (willBeLearned) {
    current.add(numId);
  } else {
    current.delete(numId);
  }
  const updated = Array.from(current);
  localStorage.setItem(getUserScopedKey(PROGRESS_STORAGE_KEY, uid), JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('sinawu:progress-updated', { detail: updated }));
  void syncMaterialProgressRemote(numId, willBeLearned, uid);
  return updated;
}

export function markMaterialLearned(materialId, learned = true, explicitUserId = null) {
  const numId = Number(materialId);
  const uid = explicitUserId || getActiveUserIdOrNull();
  const current = new Set(getLearnedMaterialIds(uid));
  if (learned) {
    current.add(numId);
  } else {
    current.delete(numId);
  }
  const updated = Array.from(current);
  localStorage.setItem(getUserScopedKey(PROGRESS_STORAGE_KEY, uid), JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('sinawu:progress-updated', { detail: updated }));
  void syncMaterialProgressRemote(numId, learned, uid);
  return updated;
}

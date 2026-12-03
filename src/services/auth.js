import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured } from './api';

const RAW_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/^["']|["']$/g, '');
const SUPABASE_URL = RAW_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '')
  .trim()
  .replace(/^["']|["']$/g, '');

let supabaseClient = null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  if (!supabaseClient) {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return supabaseClient;
}

const LOCAL_USERS_KEY = 'sinawu_local_users_v1';
const LOCAL_SESSION_KEY = 'sinawu_active_session_v1';

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(input);
}

function getLocalUsers() {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function normalizeUser(raw) {
  if (!raw) return null;
  return {
    id: raw.id,
    email: raw.email,
    name: raw.user_metadata?.full_name || raw.name || raw.email?.split('@')[0] || 'Pelajar',
    avatarUrl: raw.user_metadata?.avatar_url || raw.avatarUrl || '',
    provider: raw.provider || 'supabase',
  };
}

export function getActiveSessionUserSync() {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data } = await client.auth.getSession();
      if (data?.session?.user) {
        const user = normalizeUser({ ...data.session.user, provider: 'supabase' });
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
        return user;
      }
    } catch {
      // Fallback below
    }
  }
  return getActiveSessionUserSync();
}

export async function registerAccount({ fullName, email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = fullName.trim();

  const client = getSupabaseClient();
  if (client) {
    const { data, error } = await client.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: { full_name: cleanName },
      },
    });
    if (error) {
      throw new Error(translateAuthError(error.message));
    }

    const needsConfirmation = Boolean(data.user && !data.session);
    const user = data.session?.user
      ? normalizeUser({ ...data.session.user, provider: 'supabase' })
      : null;

    if (user) {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
      window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: user }));
    }

    return { user, needsConfirmation, mode: 'supabase' };
  }

  // Local browser account fallback (ketika belum terhubung Supabase)
  const users = getLocalUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('Email ini sudah terdaftar. Silakan masuk menggunakan akunmu.');
  }

  const salt =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const passwordHash = await hashPassword(password, salt);

  const newUser = {
    id: `local-user-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    salt,
    passwordHash,
    created_at: new Date().toISOString(),
  };

  saveLocalUsers([...users, newUser]);

  const sessionUser = normalizeUser({
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    provider: 'local',
  });
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
  window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: sessionUser }));

  return { user: sessionUser, needsConfirmation: false, mode: 'local' };
}

export async function loginAccount({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();

  const client = getSupabaseClient();
  if (client) {
    const { data, error } = await client.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) {
      throw new Error(translateAuthError(error.message));
    }
    const user = normalizeUser({ ...data.user, provider: 'supabase' });
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
    window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: user }));
    return { user, mode: 'supabase' };
  }

  // Local browser account fallback
  const users = getLocalUsers();
  const found = users.find((u) => u.email === cleanEmail);
  if (!found) {
    throw new Error('Akun dengan email tersebut belum terdaftar.');
  }
  const checkHash = await hashPassword(password, found.salt);
  if (checkHash !== found.passwordHash) {
    throw new Error('Kata sandi yang kamu masukkan salah.');
  }

  const sessionUser = normalizeUser({
    id: found.id,
    email: found.email,
    name: found.name,
    avatarUrl: found.avatarUrl || '',
    provider: 'local',
  });
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
  window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: sessionUser }));

  return { user: sessionUser, mode: 'local' };
}

export async function updateUserProfile({ fullName, avatarUrl }) {
  const cleanName = fullName.trim();
  if (!cleanName) {
    throw new Error('Nama lengkap tidak boleh kosong.');
  }

  const client = getSupabaseClient();
  if (client) {
    const { data, error } = await client.auth.updateUser({
      data: {
        full_name: cleanName,
        avatar_url: avatarUrl || '',
      },
    });
    if (error) {
      throw new Error(translateAuthError(error.message));
    }
    const updated = normalizeUser({ ...data.user, provider: 'supabase' });
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: updated }));
    return updated;
  }

  // Local browser account fallback
  const current = getActiveSessionUserSync();
  if (!current) {
    throw new Error('Sesi akun tidak ditemukan. Silakan masuk kembali.');
  }

  const users = getLocalUsers();
  const updatedUsers = users.map((u) =>
    u.id === current.id
      ? {
          ...u,
          name: cleanName,
          avatarUrl: avatarUrl !== undefined ? avatarUrl : u.avatarUrl || '',
        }
      : u
  );
  saveLocalUsers(updatedUsers);

  const updatedSession = normalizeUser({
    ...current,
    name: cleanName,
    avatarUrl: avatarUrl !== undefined ? avatarUrl : current.avatarUrl || '',
    provider: 'local',
  });
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(updatedSession));
  window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: updatedSession }));
  return updatedSession;
}

export async function logoutAccount() {
  const client = getSupabaseClient();
  if (client) {
    try {
      await client.auth.signOut();
    } catch {
      // Ignore signOut network errors
    }
  }
  localStorage.removeItem(LOCAL_SESSION_KEY);
  window.dispatchEvent(new CustomEvent('sinawu:auth-changed', { detail: null }));
}

function translateAuthError(message = '') {
  const msg = message.toLowerCase();
  if (msg.includes('invalid login credentials')) {
    return 'Email atau kata sandi salah. Periksa kembali datamu.';
  }
  if (msg.includes('user already registered')) {
    return 'Email ini sudah terdaftar. Silakan masuk.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Email kamu belum dikonfirmasi. Cek kotak masuk email terlebih dahulu.';
  }
  if (msg.includes('password should be at least')) {
    return 'Kata sandi minimal harus 6 karakter.';
  }
  return message || 'Terjadi kendala saat memproses autentikasi.';
}

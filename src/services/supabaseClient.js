import { createClient } from '@supabase/supabase-js';

const RAW_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/^["']|["']$/g, '');
export const SUPABASE_URL = RAW_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '')
  .trim()
  .replace(/^["']|["']$/g, '');

export const isSupabaseConfigured = () =>
  Boolean(
    SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_URL.includes('your-project-id') &&
      !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
  );

let clientInstance = null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  if (!clientInstance) {
    clientInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return clientInstance;
}

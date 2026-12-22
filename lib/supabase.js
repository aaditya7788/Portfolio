import { createClient } from '@supabase/supabase-js';

let clients;

export function getSupabaseClients() {
  if (clients) return clients;

  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!url || !anonKey) {
    throw new Error('SUPABASE_URL and SUPABASE_KEY must be configured.');
  }

  if (!serviceKey) {
    console.warn(
      'SUPABASE_SERVICE_KEY is not configured; admin operations will use the anon key and may fail due to RLS.',
    );
  }

  clients = {
    supabase: createClient(url, anonKey),
    supabaseAdmin: createClient(url, serviceKey || anonKey),
  };

  return clients;
}

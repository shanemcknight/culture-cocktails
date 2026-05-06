import 'server-only';
import { createClient } from '@supabase/supabase-js';

// Server-only Supabase client using the service role key.
// Bypasses Row Level Security — must NEVER be imported into client components
// or any file with the "use client" directive. The 'server-only' import above
// will cause a build-time error if this file is bundled into the client.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Cutover-safe fallback: if SUPABASE_SERVICE_ROLE_KEY is not set yet (e.g. on
// Vercel before the env var has been added), fall back to the anon key so
// admin routes keep functioning. Once RLS policies are tightened, missing
// SUPABASE_SERVICE_ROLE_KEY will correctly cause admin writes to fail —
// at which point the env var must be added in Vercel and the deployment
// rerun.
const key = serviceRoleKey || anonKey;

if (!serviceRoleKey) {
  console.warn(
    '[supabaseAdmin] SUPABASE_SERVICE_ROLE_KEY is not set; falling back to ' +
      'anon key. Admin routes will fail once RLS policies are tightened.'
  );
}

if (!supabaseUrl || !key) {
  console.warn('[supabaseAdmin] Missing Supabase environment variables');
}

export const supabaseAdmin = createClient(supabaseUrl || '', key || '', {
  auth: { autoRefreshToken: false, persistSession: false },
});

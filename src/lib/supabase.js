// Pure lightweight Supabase client & REST helper for sharqalawsat
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://mirqdeajryzepbtyheig.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_QfcfPmvxCiTn6ufWYYwhQA_4gSiIKx8';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// Fetch live posts from Supabase sharqalawsat_posts table via REST API
export async function getLiveSharqAlAwsatPosts() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sharqalawsat_posts?select=*&order=created_at.desc`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Supabase fetch notice:', err);
    return null;
  }
}

// Simple Realtime Event Listener / Polling helper for live updates
export function subscribeToSharqAlAwsatPosts(callback) {
  if (!isSupabaseConfigured) return () => {};

  // Poll every 10 seconds for instant live updates
  const interval = setInterval(async () => {
    const data = await getLiveSharqAlAwsatPosts();
    if (data && data.length > 0) {
      callback(data);
    }
  }, 10000);

  return () => clearInterval(interval);
}

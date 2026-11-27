import { createClient } from '@supabase/supabase-js'

// GitHub Actions supplies these at build time from repository secrets.
// VITE_ variables are public by design because they are bundled into the browser.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY. Configure the matching GitHub repository secrets.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

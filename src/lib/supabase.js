import { createClient } from '@supabase/supabase-js'

// Supabase settings are injected at build time from the named environment variables.
const supabaseUrl = SUPABASE_URL
const supabaseKey = SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY. Configure the matching GitHub repository secrets.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://noenzruyiqlgymherpww.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5vZW56cnV5aXFsZ3ltaGVycHd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwODIxMjYsImV4cCI6MjEwODY1ODEyNn0.EIZZEyv6EQy5n3zSSDZb4vjX4ZdHzRSB-gKhZ4KsRPw'

export const supabase = createClient(supabaseUrl, supabaseKey)

import { createClient } from '@supabase/supabase-js';

// Use environment variables with fallback values
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://iemuukatjkbrmrsjjcyb.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImllbXV1a2F0amticm1yc2pqY3liIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTg5NzksImV4cCI6MjA3MDY3NDk3OX0.ZlM_kFLLHM75VbVMwUtBWTEv-_rA4fnfqTKSqC2_yk8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});
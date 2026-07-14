import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SUPABASE_URL = "https://oroyqbgdnihqvdpfngqk.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yb3lxYmdkbmlocXZkcGZuZ3FrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MTY5MzgsImV4cCI6MjA5NzA5MjkzOH0.J4DX9HMBAIQ93IPgL7C2QdGY5RHSTvmRUQvsgN-FP_c";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export const ANON_KEY = SUPABASE_ANON_KEY;
export const FUNCTIONS_URL = `${SUPABASE_URL}/functions/v1`;

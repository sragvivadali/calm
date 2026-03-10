/**
 * Backend auth: login and signup via Supabase Auth.
 * Used by Express routes in index.js.
 */
import { supabase } from "../../lib/supabase.js";

/**
 * Sign in with email and password. Returns { user, session } or throws.
 */
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

/**
 * Sign up with email, password, and optional full name. Returns { user, session } or throws.
 */
export async function signup(email, password, options = {}) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: options.fullName ? { full_name: options.fullName } : undefined,
    },
  });
  if (error) throw error;
  return data;
}

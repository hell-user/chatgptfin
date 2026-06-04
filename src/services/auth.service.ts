import { supabase } from "./supabase";

export const signUp = async (email: string, password: string) =>
  supabase.auth.signUp({ email, password });

export const signIn = async (email: string, password: string) =>
  supabase.auth.signInWithPassword({ email, password });

export const signInWithGoogle = async () =>
  supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin + "/dashboard",
    },
  });

export const logout = async () => supabase.auth.signOut();
export const getUser = async () => supabase.auth.getUser();

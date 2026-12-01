"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthActionState = {
  error?: string;
  success?: string;
};

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = readText(formData, "email");
  const password = readText(formData, "password");

  if (!email || !password) {
    return { error: "Enter your email and password to continue." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "We couldn’t sign you in. Check your details and try again." };
  }

  redirect("/");
}

export async function signupAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = readText(formData, "email");
  const password = readText(formData, "password");
  const passwordConfirmation = readText(formData, "password_confirmation");

  if (!email || !password) {
    return { error: "Enter your email and password to create an account." };
  }

  if (password.length < 6) {
    return { error: "Your password must be at least 6 characters." };
  }

  if (password !== passwordConfirmation) {
    return { error: "Your passwords don’t match." };
  }

  const requestHeaders = await headers();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    requestHeaders.get("origin") ??
    `${requestHeaders.get("x-forwarded-proto") ?? "http"}://${requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000"}`;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: new URL("/auth/callback", origin).toString() },
  });

  if (error) {
    return { error: "We couldn’t create your account. Check your details and try again." };
  }

  if (data.session) {
    redirect("/");
  }

  return {
    success: "Check your inbox for a confirmation link to finish creating your account.",
  };
}

export async function signOutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }

  redirect("/");
}

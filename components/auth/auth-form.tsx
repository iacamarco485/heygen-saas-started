"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, signupAction, type AuthActionState } from "@/app/auth/actions";

type AuthFormProps = {
  mode: "login" | "signup";
  registered?: boolean;
  authError?: boolean;
};

const initialState: AuthActionState = {};

export function AuthForm({ mode, registered = false, authError = false }: AuthFormProps) {
  const isSignup = mode === "signup";
  const action = isSignup ? signupAction : loginAction;
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <div className="w-full max-w-md rounded-[28px] border border-[#e9e7df] bg-white p-7 shadow-[0_25px_80px_-50px_rgba(38,40,31,0.3)] sm:p-9">
      <div className="mb-8">
        <span className="text-xs font-semibold tracking-[0.16em] text-[#78865b] uppercase">
          {isSignup ? "Your next story starts here" : "Good to see you again"}
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-[#24251f]">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#77776e]">
          {isSignup
            ? "Sign up with your email and start making videos."
            : "Log in to pick up right where you left off."}
        </p>
      </div>

      {registered && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-[#dce7ce] bg-[#f2f7ec] px-4 py-3 text-sm leading-5 text-[#52633b]"
        >
          Account created. If email confirmation is enabled, check your inbox before logging in.
        </p>
      )}
      {authError && (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-[#f0d8d2] bg-[#fff5f2] px-4 py-3 text-sm leading-5 text-[#9a4f3e]"
        >
          We couldn’t confirm your email. Please try the link again or create a new account.
        </p>
      )}
      {state.error && (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-[#f0d8d2] bg-[#fff5f2] px-4 py-3 text-sm leading-5 text-[#9a4f3e]"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-[#dce7ce] bg-[#f2f7ec] px-4 py-3 text-sm leading-5 text-[#52633b]"
        >
          {state.success}
        </p>
      )}

      <form action={formAction} className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#42433b]">Email address</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 w-full rounded-xl border border-[#e4e2da] bg-[#fdfdfb] px-4 text-sm text-[#2c2d27] outline-none transition placeholder:text-[#aaa99f] focus:border-[#9daa81] focus:ring-4 focus:ring-[#dce6cc]/50"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#42433b]">Password</span>
          <input
            type="password"
            name="password"
            required
            minLength={isSignup ? 6 : undefined}
            autoComplete={isSignup ? "new-password" : "current-password"}
            placeholder={isSignup ? "At least 6 characters" : "Your password"}
            className="h-12 w-full rounded-xl border border-[#e4e2da] bg-[#fdfdfb] px-4 text-sm text-[#2c2d27] outline-none transition placeholder:text-[#aaa99f] focus:border-[#9daa81] focus:ring-4 focus:ring-[#dce6cc]/50"
          />
        </label>
        {isSignup && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[#42433b]">Confirm password</span>
            <input
              type="password"
              name="password_confirmation"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Enter your password again"
              className="h-12 w-full rounded-xl border border-[#e4e2da] bg-[#fdfdfb] px-4 text-sm text-[#2c2d27] outline-none transition placeholder:text-[#aaa99f] focus:border-[#9daa81] focus:ring-4 focus:ring-[#dce6cc]/50"
            />
          </label>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#24251f] px-5 text-sm font-semibold text-white transition hover:bg-[#41443a] disabled:cursor-wait disabled:opacity-65"
        >
          {isPending ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#77776e]">
        {isSignup ? "Already have an account?" : "New to HeyGen Studio?"}{" "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-semibold text-[#586740] underline-offset-4 hover:underline"
        >
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}

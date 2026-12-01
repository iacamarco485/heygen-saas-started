import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

type LoginPageProps = {
  searchParams: Promise<{ registered?: string; authError?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5 py-12">
          <p className="text-sm text-[#77776e]">Loading your account…</p>
        </main>
      }
    >
      <LoginPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginPageContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#5b6547] hover:text-[#30312b]"
        >
          ← Back to home
        </Link>
        <AuthForm
          mode="login"
          registered={params.registered === "true"}
          authError={params.authError === "confirmation"}
        />
      </div>
    </main>
  );
}

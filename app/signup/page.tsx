import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#5b6547] hover:text-[#30312b]"
        >
          ← Back to home
        </Link>
        <AuthForm mode="signup" />
      </div>
    </main>
  );
}

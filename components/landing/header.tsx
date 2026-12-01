import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { signOutAction } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

const navigation = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export function Header() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 border-b border-[#e7e5df] bg-[#fbfaf7]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
            <Link href="/" className="flex items-center gap-2.5" aria-label="HeyGen Studio home">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#22221f] text-[#c8f169]">
                <Clapperboard size={19} strokeWidth={2.2} />
              </span>
              <span className="text-[17px] font-semibold tracking-[-0.06em] text-[#22221f]">
                heygen<span className="text-[#8f9d70]">studio</span>
              </span>
            </Link>
            <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-[#686861]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="h-10 w-24" aria-hidden="true" />
          </div>
        </header>
      }
    >
      <AuthenticatedHeader />
    </Suspense>
  );
}

async function AuthenticatedHeader() {
  const supabase = await createClient();
const {
  data: { user },
  error,
} = await supabase.auth.getUser();

if (error && error.name !== "AuthSessionMissingError") {
  console.error("Error fetching user in header:", error.message);
}

  const initials = (user?.email ?? "You")
    .split("@")[0]
    .split(/[.\s_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e5df] bg-[#fbfaf7]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="HeyGen Studio home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#22221f] text-[#c8f169]">
            <Clapperboard size={19} strokeWidth={2.2} />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.06em] text-[#22221f]">
            heygen<span className="text-[#8f9d70]">studio</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#686861] transition-colors hover:text-[#22221f]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <details className="group relative">
              <summary
                aria-label="Open account menu"
                className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-[#deddd6] bg-white text-sm font-semibold text-[#33342d] transition hover:border-[#9ca78a] [&::-webkit-details-marker]:hidden"
              >
                {initials}
              </summary>
              <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-[#e7e5df] bg-white p-2 shadow-xl shadow-black/10">
                <p className="truncate px-3 py-2 text-sm text-[#686861]">{user.email}</p>
                <div className="my-1 border-t border-[#eeede8]" />
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#36362f] transition hover:bg-[#f5f4ef]"
                  >
                    Log out
                  </button>
                </form>
              </div>
            </details>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden px-2 py-2 text-sm font-semibold text-[#34342e] transition hover:text-[#747d60] sm:inline-flex"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#24251f] px-4 text-sm font-semibold text-white transition hover:bg-[#41443a]"
              >
                Get started <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { AtSign, BriefcaseBusiness, Clapperboard, CirclePlay } from "lucide-react";

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Get started", href: "/signup" },
    ],
  },
  {
    title: "Your account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create an account", href: "/signup" },
    ],
  },
  {
    title: "Say hello",
    links: [{ label: "Contact", href: "mailto:hello@heygen.com" }],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#24251f] px-5 pb-8 pt-14 text-white sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="HeyGen Studio home">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#c8e889] text-[#24251f]">
                <Clapperboard size={19} />
              </span>
              <span className="text-[17px] font-semibold tracking-[-0.06em]">
                heygen<span className="text-[#c8e889]">studio</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/50">
              Your next big idea is closer than you think. Let&apos;s make it move.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/30 hover:text-white"
              >
                <AtSign size={16} />
              </a>
              <a
                href="https://www.linkedin.com/"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/30 hover:text-white"
              >
                <BriefcaseBusiness size={16} />
              </a>
              <a
                href="https://www.youtube.com/"
                aria-label="YouTube"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/30 hover:text-white"
              >
                <CirclePlay size={16} />
              </a>
            </div>
          </div>
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-semibold tracking-wide text-white/85">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 HeyGen Studio. All rights reserved.</span>
          <span>Made for stories worth sharing.</span>
        </div>
      </div>
    </footer>
  );
}

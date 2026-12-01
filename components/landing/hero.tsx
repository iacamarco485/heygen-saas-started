import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CirclePlay,
  Sparkles,
  WandSparkles,
} from "lucide-react";

export function Hero() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#fbfaf7] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 size-[520px] rounded-full bg-[#dff0bd]/50 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-48 left-[-120px] size-[400px] rounded-full bg-[#f7dfce]/50 blur-[100px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="max-w-[590px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e5e6db] bg-white/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#626c4e] shadow-sm">
            <Sparkles size={14} className="text-[#84945e]" />
            YOUR NEXT BIG IDEA, ON SCREEN
          </div>
          <h1 className="text-[clamp(3.2rem,7.3vw,6.25rem)] leading-[0.96] font-semibold tracking-[-0.075em] text-[#24251f]">
            Make every
            <br />
            story <span className="font-serif font-medium italic text-[#78865b]">move.</span>
          </h1>
          <p className="mt-7 max-w-[470px] text-lg leading-8 text-[#696960] sm:text-[19px]">
            Turn a simple script into a video people want to watch. Create, edit, and share
            studio-quality stories without the studio.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="inline-flex h-13 items-center gap-3 rounded-full bg-[#24251f] px-6 text-sm font-semibold text-white shadow-lg shadow-[#24251f]/10 transition hover:-translate-y-0.5 hover:bg-[#41443a]"
            >
              Create your first video <ArrowUpRight size={17} />
            </Link>
            <a
              href="#features"
              className="inline-flex h-12 items-center gap-2 px-2 text-sm font-semibold text-[#56564e] transition hover:text-[#24251f]"
            >
              See how it works <ArrowDown size={15} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#77776e]">
            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-[#71824f]" /> Start for free
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-[#71824f]" /> No editing experience needed
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute -left-6 top-10 z-10 hidden rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-xl shadow-[#5f604b]/10 backdrop-blur sm:block">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#edf3e3] text-[#667647]">
                <WandSparkles size={17} />
              </span>
              <span>
                <span className="block text-xs font-semibold text-[#35362f]">Your video is ready</span>
                <span className="mt-0.5 block text-[11px] text-[#85857c]">Created in 2 minutes</span>
              </span>
            </div>
          </div>
          <div className="absolute -right-3 bottom-14 z-10 hidden items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#424339] shadow-xl shadow-[#5f604b]/10 backdrop-blur sm:flex">
            <span className="size-2 rounded-full bg-[#a4c577]" />
            Ready to share
          </div>
          <div className="rounded-[30px] border border-white bg-[#ecebe4] p-2.5 shadow-[0_35px_90px_-40px_rgba(39,44,28,0.38)] sm:p-4">
            <div className="overflow-hidden rounded-[22px] bg-[#25271f]">
              <div className="flex h-12 items-center justify-between border-b border-white/10 px-4 sm:px-5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#eb8574]" />
                  <span className="size-2 rounded-full bg-[#e7c56e]" />
                  <span className="size-2 rounded-full bg-[#9cbd77]" />
                </div>
                <div className="rounded-full bg-white/10 px-3 py-1 text-[10px] tracking-wide text-white/55">
                  MY FIRST BRAND FILM
                </div>
                <span className="size-5" />
              </div>
              <div className="relative aspect-[1.24] overflow-hidden bg-[radial-gradient(ellipse_at_68%_30%,#e0ad7b_0%,#b57651_21%,#39443a_53%,#22271f_78%)]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#171b17]/95 via-transparent to-black/5" />
                <div className="absolute right-[13%] top-[12%] h-[82%] w-[42%] rounded-t-[48%] bg-[linear-gradient(115deg,#313a31_0%,#1d241e_48%,#151b16_100%)] shadow-2xl">
                  <div className="absolute left-[13%] top-[8%] h-[31%] w-[72%] rounded-t-[50%] bg-[linear-gradient(130deg,#d9aa81,#a56e50)]" />
                  <div className="absolute left-[14%] top-[32%] h-[12%] w-[71%] rounded-t-[45%] bg-[#262b24]" />
                  <div className="absolute left-[25%] top-[38%] h-[6%] w-[7%] rounded-full bg-[#1e241d]" />
                  <div className="absolute right-[25%] top-[38%] h-[6%] w-[7%] rounded-full bg-[#1e241d]" />
                  <div className="absolute left-[37%] top-[48%] h-[2px] w-[25%] rounded-full bg-[#724b3b]" />
                  <div className="absolute inset-x-[-15%] bottom-[-8%] h-[40%] rounded-t-[50%] bg-[linear-gradient(110deg,#647253,#313c30_65%,#252d25)]" />
                </div>
                <div className="absolute left-[8%] top-[12%] h-[38%] w-[20%] rounded-full bg-[#f2c397]/20 blur-2xl" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[9px] font-semibold tracking-widest text-white/80 backdrop-blur">
                    <Sparkles size={10} /> MADE WITH HEYGEN STUDIO
                  </div>
                  <p className="max-w-[320px] text-2xl leading-tight font-medium tracking-[-0.045em] text-white sm:text-3xl">
                    Good ideas deserve to be seen.
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[43%] flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white shadow-lg backdrop-blur-md"
                >
                  <CirclePlay size={29} strokeWidth={1.5} />
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#d7dfca] text-[10px] font-bold text-[#454c39]">
                    H
                  </span>
                  <span className="text-[11px] font-medium text-white/70">A new take, in minutes</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-white/40">
                  <span className="size-1.5 rounded-full bg-[#a9c783]" /> 00:38
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-20 max-w-7xl border-t border-[#e8e6de] pt-8 text-center sm:mt-24">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#929188] uppercase">
          Your whole creative process, in one place
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm font-semibold tracking-[-0.04em] text-[#87877d] sm:gap-x-16">
          <span>script</span>
          <span>✳ avatar</span>
          <span>✳ voice</span>
          <span>✳ video</span>
          <span>✳ share</span>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    description: "A little room to explore.",
    price: "$0",
    period: "forever",
    cta: "Try it free",
    featured: false,
    features: ["3 videos per month", "Standard avatars", "720p exports", "Community support"],
  },
  {
    name: "Pro",
    description: "For ideas on the move.",
    price: "$24",
    period: "per month",
    cta: "Choose Pro",
    featured: true,
    features: ["Unlimited video drafts", "Premium avatars & voices", "1080p exports", "Brand kit & templates"],
  },
  {
    name: "Enterprise",
    description: "A creative team, in sync.",
    price: "Let's talk",
    period: "custom plans",
    cta: "Talk to our team",
    featured: false,
    features: ["Everything in Pro", "Team workspace", "Custom brand controls", "Priority support"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#f6f5f0] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold tracking-[0.17em] text-[#78865b] uppercase">
            Straightforward plans
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.065em] text-[#24251f] sm:text-5xl">
            Make room for big ideas.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#77776e]">
            Start free. Find your rhythm. Upgrade when you&apos;re ready.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-[26px] border p-7 sm:p-8 ${
                plan.featured
                  ? "border-[#34372d] bg-[#292b24] text-white shadow-[0_25px_70px_-35px_rgba(34,37,29,0.55)]"
                  : "border-[#e8e6de] bg-white text-[#292a24]"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 right-7 rounded-full bg-[#c8e889] px-3 py-1 text-[10px] font-bold tracking-wide text-[#394329] uppercase">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className={`mt-1 text-sm ${plan.featured ? "text-white/55" : "text-[#818178]"}`}>
                {plan.description}
              </p>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-[-0.07em]">{plan.price}</span>
                <span className={`text-xs ${plan.featured ? "text-white/50" : "text-[#85857b]"}`}>
                  {plan.period}
                </span>
              </div>
              <Link
                href={plan.name === "Enterprise" ? "mailto:hello@heygen.com" : "/signup"}
                className={`mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-[#c8e889] text-[#292d23] hover:bg-[#d8f3a5]"
                    : "border border-[#deddd6] bg-white text-[#30312b] hover:bg-[#f6f5f0]"
                }`}
              >
                {plan.cta} <ArrowUpRight size={15} />
              </Link>
              <div className={`my-7 border-t ${plan.featured ? "border-white/10" : "border-[#eeede8]"}`} />
              <p className={`text-xs font-semibold ${plan.featured ? "text-white/55" : "text-[#818178]"}`}>
                What&apos;s included
              </p>
              <ul className="mt-4 space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-center gap-2.5 text-sm ${
                      plan.featured ? "text-white/80" : "text-[#626259]"
                    }`}
                  >
                    <Check
                      size={15}
                      className={plan.featured ? "text-[#c8e889]" : "text-[#78865b]"}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

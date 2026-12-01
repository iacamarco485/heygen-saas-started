import {
  AudioLines,
  Captions,
  Clapperboard,
  Languages,
  PanelsTopLeft,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

const features: {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}[] = [
  {
    icon: WandSparkles,
    title: "From prompt to polished",
    description: "Start with an idea or a script. Get a clear first cut you can make your own.",
    color: "bg-[#f0f3e8] text-[#718050]",
  },
  {
    icon: Clapperboard,
    title: "Your cast, your way",
    description: "Choose expressive presenters and scenes that feel right for your story.",
    color: "bg-[#f6ece5] text-[#a66e4d]",
  },
  {
    icon: AudioLines,
    title: "Voices that connect",
    description: "Find a natural-sounding voice and give every line the right energy.",
    color: "bg-[#eaeef3] text-[#637b98]",
  },
  {
    icon: Languages,
    title: "Speak every language",
    description: "Adapt your videos for audiences around the world, without starting over.",
    color: "bg-[#f4eee0] text-[#9b8045]",
  },
  {
    icon: Captions,
    title: "Captions, in a click",
    description: "Make each video easier to follow with perfectly timed subtitles.",
    color: "bg-[#f1eaf2] text-[#916c94]",
  },
  {
    icon: PanelsTopLeft,
    title: "One easy workspace",
    description: "Keep scripts, edits, and finished videos together from first draft to final.",
    color: "bg-[#e8f0ed] text-[#598273]",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-[620px] text-center">
          <span className="text-xs font-semibold tracking-[0.17em] text-[#78865b] uppercase">
            Meet your new creative toolkit
          </span>
          <h2 className="mt-4 text-4xl leading-[1.08] font-semibold tracking-[-0.065em] text-[#24251f] sm:text-5xl">
            Everything you need to bring it to life.
          </h2>
          <p className="mt-5 text-base leading-7 text-[#77776e]">
            Less time wrestling with tools. More time making something worth watching.
          </p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description, color }) => (
            <article
              key={title}
              className="rounded-[24px] border border-[#eeede8] bg-[#fff] p-7 transition duration-200 hover:-translate-y-1 hover:border-[#d9ddcf] hover:shadow-[0_18px_50px_-35px_rgba(40,44,31,0.32)] sm:p-8"
            >
              <span className={`flex size-11 items-center justify-center rounded-2xl ${color}`}>
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-[-0.035em] text-[#30312b]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#7b7b72]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";

const PROGRAMS = [
  {
    title: "New to Yoga",
    description: "A slower introduction to basic poses, breath work and alignment principles.",
    image: "/images/times.webp",
    alt: "Student stretching on a yoga mat",
    href: "#schedule",
    link: "Start gently",
    layout: "lg:col-span-7",
    imageClass: "aspect-[3/2] rounded-[2rem]",
  },
  {
    title: "Standard Classes",
    description: "A complete 90-minute practice with functional movement, clear cues and personal adjustments.",
    image: "/images/prices.webp",
    alt: "Tropical garden beside the yoga shala",
    href: "#schedule",
    link: "Explore classes",
    layout: "lg:col-span-5 lg:mt-24",
    imageClass: "aspect-[4/5] rounded-[8rem_2rem_2rem_2rem]",
  },
  {
    title: "Workshops",
    description: "Deep-dive sessions for experienced students and teachers maintaining YACEP credits.",
    image: "/images/yacep.webp",
    alt: "Hands and feet positioned during a yoga practice",
    href: "#modules",
    link: "Discover workshops",
    layout: "lg:col-span-8 lg:col-start-4",
    imageClass: "aspect-[16/9] rounded-[2rem_2rem_6rem_2rem]",
  },
];

export function Programs() {
  return (
    <section id="programs" className="frame bg-masa-white">
      <div className="max-content gutter">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight text-masa-blue-deep md:text-6xl">
            Three ways to practice.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">
            From your first class to advanced teacher education, every program is built around functional movement and personalised learning.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {PROGRAMS.map((program, index) => (
            <Reveal key={program.title} direction={index === 1 ? "left" : "right"} className={program.layout}>
              <article className="group">
                <a href={program.href} className="block" aria-label={`${program.link}: ${program.title}`}>
                  <div className="overflow-hidden rounded-[inherit]">
                    <ParallaxImage
                      src={program.image}
                      alt={program.alt}
                      className={`${program.imageClass} w-full transition-transform duration-700 group-hover:scale-[1.025]`}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-5 border-t border-masa-sand pt-4">
                    <div>
                      <h3 className="font-sans text-2xl font-semibold text-masa-blue-deep md:text-3xl">{program.title}</h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-foreground/70">{program.description}</p>
                    </div>
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-sans text-sm font-semibold text-masa-blue">
                      {program.link}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

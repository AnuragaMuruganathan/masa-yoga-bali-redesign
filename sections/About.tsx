import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";

const HIGHLIGHTS = [
  { title: "Family-run", description: "A personal shala in relaxed Sanur." },
  { title: "14 years", description: "Teaching experience, ERYT-500." },
  { title: "Functional yoga", description: "Alignment, breath and self-inquiry." },
];

export function About() {
  return (
    <section id="about" className="frame relative overflow-hidden bg-masa-cream">
      <div className="max-content gutter">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="right" className="lg:col-span-7">
            <ParallaxImage
              src="/images/about.webp"
              alt="Tropical plants outside the MASA Yoga shala"
              className="aspect-[3/2] w-full max-w-[640px] rounded-[2rem_5rem_2rem_2rem] shadow-xl"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal direction="left">
              <h2 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight text-masa-blue-deep md:text-5xl">
                A family-run shala in sunny Sanur.
              </h2>
            </Reveal>
            <Reveal direction="left" delay={0.08}>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/75">
                <p>We are a small family-run yoga shala in relaxed Sanur. Our space is calm, personal and intentionally unhurried.</p>
                <p>Three programs — from New to Yoga to advanced workshops — for anyone wanting to learn in a relaxed, custom-fit environment.</p>
                <p>Lead teacher Ron Brooks is ERYT-500 certified with 14 years of experience. His functional style helps students become their own teacher.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-masa-sand pt-7 md:grid-cols-3">
          {HIGHLIGHTS.map((highlight, index) => (
            <Reveal key={highlight.title} delay={index * 0.08}>
              <div className="border-l-2 border-masa-blue-light pl-4">
                <p className="font-sans text-xl font-semibold text-masa-blue-deep">{highlight.title}</p>
                <p className="mt-1 text-base text-foreground/70">{highlight.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

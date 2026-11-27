"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MagneticLink } from "@/components/MagneticLink";
import { ParallaxImage } from "@/components/ParallaxImage";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 28 },
    animate: reducedMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="hero" className="frame frame-full relative overflow-hidden bg-gradient-to-br from-masa-cream via-masa-white to-masa-blue-soft/40">
      <div className="max-content gutter relative z-10 grid h-full items-center gap-10 pt-28 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-7">
          <motion.h1
            {...entrance(0.1)}
            className="text-balance font-sans text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-masa-blue-deep md:text-7xl lg:text-8xl"
          >
            Bringing Sanur vibes
            <span className="mt-2 block font-sans font-semibold not-italic tracking-[-0.045em] text-masa-blue-light">to your practice.</span>
          </motion.h1>
          <motion.p {...entrance(0.25)} className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
            Masa means time, period or season. At MASA Yoga Bali it marks the starting point of your yoga journey — flow, alignment and functional practice in sunny Sanur.
          </motion.p>
          <motion.div {...entrance(0.4)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticLink href="#programs">Explore Classes</MagneticLink>
            <MagneticLink href="#contact" variant="secondary">Contact the Shala</MagneticLink>
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <ParallaxImage
            src="/images/teacher.webp"
            alt="Ron Brooks at the MASA Yoga shala in Sanur"
            priority
            className="ml-auto aspect-[3/2] w-full max-w-[640px] rounded-[2rem] shadow-2xl lg:rounded-[3rem_1rem_3rem_1rem]"
            sizes="(max-width: 1024px) 100vw, 640px"
          />
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-[2rem] border border-masa-blue-light/40" />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";

const IMAGES = [
  { src: "/images/about.webp", alt: "Tropical plants outside the yoga shala", layout: "md:col-span-4 md:row-span-2" },
  { src: "/images/yacep.webp", alt: "Hands and feet during a yoga practice", layout: "md:col-span-3 md:row-span-1" },
  { src: "/images/times.webp", alt: "Student stretching on a yoga mat", layout: "md:col-span-2 md:row-span-2" },
  { src: "/images/prices.webp", alt: "Garden beside the yoga shala", layout: "md:col-span-3 md:row-span-1" },
  { src: "/images/learning-modules.webp", alt: "Yoga learning module at MASA Yoga Bali", layout: "md:col-span-3 md:row-span-1" },
  { src: "/images/teacher.webp", alt: "Teacher Ron Brooks at the shala", layout: "md:col-span-3 md:row-span-1" },
];

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef(0);
  const reducedMotion = useReducedMotion();

  const close = () => {
    setSelected(null);
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };
  const previous = () => setSelected((value) => value === null ? null : (value - 1 + IMAGES.length) % IMAGES.length);
  const next = () => setSelected((value) => value === null ? null : (value + 1) % IMAGES.length);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>("button, [href], [tabindex='0']");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="gallery" className="frame bg-masa-white">
      <div className="max-content gutter">
        <Reveal className="mb-10 max-w-2xl">
          <h2 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight text-masa-blue-deep md:text-6xl">
            The Yoga Experience
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">Light, space and calm. A glimpse inside the shala and the practice.</p>
        </Reveal>

        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-12">
          {IMAGES.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.05} className={`${image.layout} col-span-1`}>
              <button
                type="button"
                aria-label={`Open photo: ${image.alt}`}
                onClick={(event) => {
                  returnFocusRef.current = event.currentTarget;
                  setSelected(index);
                }}
                className="group relative h-full w-full overflow-hidden rounded-2xl text-left"
              >
                <ParallaxImage
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 45vw"
                />
                <span className="absolute inset-0 bg-masa-blue-deep/0 transition-colors group-hover:bg-masa-blue-deep/20" />
                <Expand aria-hidden="true" className="absolute bottom-4 right-4 h-5 w-5 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Yoga experience image viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-masa-blue-deep/95 p-4 backdrop-blur-md"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX; }}
            onTouchEnd={(event) => {
              const distance = event.changedTouches[0].clientX - touchStart.current;
              if (Math.abs(distance) > 45) {
                if (distance > 0) previous();
                else next();
              }
            }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={previous}
              aria-label="Show previous photo"
              className="absolute left-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-8"
            >
              <ChevronLeft aria-hidden="true" className="h-7 w-7" />
            </button>

            <motion.figure
              key={IMAGES[selected].src}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-5xl"
            >
              <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl">
                <Image
                  src={IMAGES[selected].src}
                  alt={IMAGES[selected].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-center text-base text-white/85">{IMAGES[selected].alt}</figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={next}
              aria-label="Show next photo"
              className="absolute right-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-8"
            >
              <ChevronRight aria-hidden="true" className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

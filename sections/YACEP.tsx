"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const MODULES = [
  { title: "Intro to yoga", description: "Get comfortable attending a standard class. Basic poses, breath work and how classes are conducted." },
  { title: "Strengthen the body", description: "Core, leg and glute function as stabilisers and movers. Assess range of motion and correct imbalance." },
  { title: "Science of stretching", description: "Understand how the body responds to stretching. Practice the five types and when to use each." },
  { title: "Hips: stability & mobility", description: "Explore the hip joint, the five muscle groups attached to it and poses that address compensation." },
  { title: "Twists", description: "Why twists matter and how to do them safely. Spine structure, safe rotation and types of twists." },
  { title: "Healthy back", description: "Back-bend mechanics through traction, leverage and contraction. Poses and strategies to reduce discomfort." },
  { title: "Arm balances", description: "Balance points, alignment modifications and the strength-plus-flexibility equation." },
  { title: "Relaxing yoga", description: "Five guidelines for deep relaxation, targeting connective tissue with breath and props." },
  { title: "Inversions", description: "Prepare the body and mind to be upside down. Foundation work for shoulderstand, headstand and handstand." },
  { title: "Sequencing", description: "Put it all together. Learning styles, class parts and building blocks to create student-fit sequences." },
];

export function YACEP() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>("[data-module-card]")[index];
    if (!track || !card) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
    setActive(index);
  };

  return (
    <section id="modules" className="frame relative overflow-hidden bg-masa-blue-deep text-masa-white">
      <div className="max-content gutter">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              YACEP Learning Modules
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Ten anatomically based modules that complement each other, taking students from the basics through to more complex concepts and poses.
            </p>
            <p className="mt-3 text-base text-white/70">
              Each module includes two hours in class, a manual, a knowledge check and teacher review.
            </p>
          </Reveal>
          <div className="flex gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => goTo(Math.max(0, active - 1))}
              disabled={active === 0}
              aria-label="Show previous learning module"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 px-5 py-2 font-sans font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" /> Previous
            </button>
            <button
              type="button"
              onClick={() => goTo(Math.min(MODULES.length - 1, active + 1))}
              disabled={active === MODULES.length - 1}
              aria-label="Show next learning module"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-masa-white px-5 py-2 font-sans font-semibold text-masa-blue-deep transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label="YACEP learning modules carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(Math.max(0, active - 1));
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              goTo(Math.min(MODULES.length - 1, active + 1));
            }
          }}
          onScroll={(event) => {
            const track = event.currentTarget;
            const cards = [...track.querySelectorAll<HTMLElement>("[data-module-card]")];
            const nearest = cards.reduce((best, card, index) =>
              Math.abs(card.offsetLeft - track.scrollLeft) < Math.abs(cards[best].offsetLeft - track.scrollLeft) ? index : best, 0);
            if (nearest !== active) setActive(nearest);
          }}
          className="mt-10 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-4 no-scrollbar"
        >
          {MODULES.map((module, index) => (
            <article
              key={module.title}
              data-module-card
              aria-label={module.title}
              className={`w-[82vw] shrink-0 snap-start rounded-3xl border p-6 transition-colors duration-500 md:w-[42%] lg:w-[30%] ${
                active === index ? "border-masa-blue-light bg-masa-blue/70" : "border-white/15 bg-masa-blue/35"
              }`}
            >
              <span aria-hidden="true" className={`block h-1 w-12 rounded-full transition-all duration-500 ${active === index ? "bg-masa-blue-light" : "bg-white/20"}`} />
              <h3 className="mt-6 font-sans text-2xl font-semibold leading-tight text-white">{module.title}</h3>
              <details className="group mt-5 border-t border-white/15 pt-3">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-sans text-base font-semibold text-masa-blue-soft [&::-webkit-details-marker]:hidden">
                  Explore topic
                  <Plus aria-hidden="true" className="h-5 w-5 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-base leading-relaxed text-white/85">{module.description}</p>
              </details>
            </article>
          ))}
        </div>

        <div
          role="progressbar"
          aria-label="Module exploration progress"
          aria-valuemin={1}
          aria-valuemax={MODULES.length}
          aria-valuenow={active + 1}
          className="mt-4 h-1 overflow-hidden rounded-full bg-white/15"
        >
          <div
            className="h-full rounded-full bg-masa-blue-light transition-transform duration-500"
            style={{ width: "100%", transform: `scaleX(${(active + 1) / MODULES.length})`, transformOrigin: "left" }}
          />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { CalendarDays, Check, ChevronRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SCHEDULE = [
  { program: "New to Yoga", duration: "By appointment", note: "Concept-based", detail: "A slower introduction to basic poses, breath work and alignment principles." },
  { program: "Standard Class", duration: "90 minutes", note: "By appointment", detail: "A complete practice with functional movement, clear cues and personal adjustments." },
  { program: "Workshops", duration: "2+ hours", note: "By appointment", detail: "Deep-dive sessions for experienced students and teachers maintaining YACEP credits." },
];

const PRICING = [
  { item: "Standard 90-minute class", topic: "Standard Class", price: "100k IDR", detail: "Per student" },
  { item: "Workshop (120 min)", topic: "Workshops", price: "300k IDR", detail: "Per student" },
];

const DAYS = ["Flexible", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const FILTERS = ["All", ...SCHEDULE.map((item) => item.program)];

export function Schedule() {
  const [filter, setFilter] = useState("All");
  const [topic, setTopic] = useState("Standard Class");
  const [day, setDay] = useState("Flexible");
  const visibleClasses = filter === "All" ? SCHEDULE : SCHEDULE.filter((item) => item.program === filter);
  const price = PRICING.find((item) => item.topic === topic)?.price;
  const message = `Hello MASA Yoga Bali, I would like to enquire about ${topic}${day !== "Flexible" ? ` on ${day}` : ""}. Please share availability and booking details.`;
  const bookingUrl = `https://wa.me/6281213925139?text=${encodeURIComponent(message)}`;

  return (
    <section id="schedule" className="frame bg-masa-cream">
      <div className="max-content gutter">
        <Reveal className="max-w-2xl">
          <h2 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight text-masa-blue-deep md:text-6xl">
            Schedule & Pricing
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">
            All classes are by appointment only. Choose a class and preferred day to prepare your enquiry.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter classes">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                if (item !== "All") setTopic(item);
              }}
              className={`min-h-11 rounded-full border px-4 py-2 font-sans text-sm font-semibold transition-colors ${
                filter === item ? "border-masa-blue bg-masa-blue text-white" : "border-masa-sand bg-masa-white text-masa-blue hover:border-masa-blue"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid overflow-hidden rounded-3xl shadow-xl lg:grid-cols-2">
          <div className="bg-masa-white p-6 md:p-9">
            <h3 className="font-sans text-2xl font-semibold text-masa-blue-deep">Class discovery</h3>
            <div className="mt-5 divide-y divide-masa-sand">
              {visibleClasses.map((item) => (
                <details key={item.program} className="group py-2">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block font-sans text-lg font-semibold text-foreground">{item.program}</span>
                      <span className="text-sm text-foreground/65">{item.duration}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="rounded-full bg-masa-blue-soft/60 px-3 py-1 text-sm font-medium text-masa-blue-deep">{item.note}</span>
                      <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-90" />
                    </span>
                  </summary>
                  <p className="pb-3 pr-6 text-base leading-relaxed text-foreground/70">{item.detail}</p>
                </details>
              ))}
            </div>

            <div className="mt-7 border-t border-masa-sand pt-5">
              <div className="flex items-center gap-2 font-sans text-base font-semibold text-masa-blue-deep">
                <CalendarDays aria-hidden="true" className="h-5 w-5" /> Preferred enquiry day
              </div>
              <p className="mt-1 text-sm text-foreground/65">This is a preference, not a live availability calendar.</p>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar" aria-label="Preferred enquiry day">
                {DAYS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={day === item}
                    onClick={() => setDay(item)}
                    className={`min-h-11 shrink-0 rounded-full border px-3 py-2 font-sans text-sm font-semibold transition-colors ${
                      day === item ? "border-masa-blue bg-masa-blue text-white" : "border-masa-sand text-masa-blue hover:border-masa-blue"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-masa-blue p-6 text-white md:p-9">
            <h3 className="font-sans text-2xl font-semibold">Pricing</h3>
            <div className="mt-5 space-y-3" aria-label="Select a priced class">
              {PRICING.map((item) => (
                <button
                  key={item.item}
                  type="button"
                  aria-pressed={topic === item.topic}
                  onClick={() => setTopic(item.topic)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-colors ${
                    topic === item.topic ? "border-masa-blue-light bg-white/10" : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <span>
                    <span className="block font-sans text-base font-semibold">{item.item}</span>
                    <span className="text-sm text-white/75">{item.detail}</span>
                  </span>
                  <span className="flex items-center gap-2 font-sans text-xl font-bold text-masa-blue-soft">
                    {item.price}
                    {topic === item.topic && <Check aria-hidden="true" className="h-5 w-5" />}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-white/20 pb-4">
              <span>
                <span className="block font-sans text-base font-semibold">Yoga mat & props</span>
                <span className="text-sm text-white/75">Provided</span>
              </span>
              <span className="font-sans text-xl font-bold text-masa-blue-soft">Included</span>
            </div>

            <p aria-live="polite" className="mt-6 text-base text-white/85">
              Enquiry: <strong>{topic}</strong>{price ? ` · ${price}` : ""} · {day}
            </p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-masa-white px-6 py-3 text-center font-sans text-base font-semibold text-masa-blue transition-transform hover:scale-[1.02]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const MAP_URL = "https://www.google.com/maps/search/?api=1&query=-8.69634,115.26145";

const CONTACTS = [
  { title: "Studio Location", value: "Jalan Kesari II, Sanur, Bali", href: MAP_URL, icon: MapPin },
  { title: "WhatsApp", value: "+62 812 1392 5139", href: "https://wa.me/6281213925139", icon: MessageCircle },
  { title: "Call", value: "+62 812 1392 5139", href: "tel:+6281213925139", icon: Phone },
  { title: "Email", value: "ronbrooks1958@gmail.com", href: "mailto:ronbrooks1958@gmail.com", icon: Mail },
];

export function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const [status, setStatus] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();

  const close = () => {
    setFormOpen(false);
    setStatus("");
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  useEffect(() => {
    if (!formOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>("button, input, textarea, [href]");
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
  }, [formOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("Please complete your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const text = `Hello MASA Yoga Bali, my name is ${name}. ${message} You can reply to me at ${email}.`;
    const popup = window.open(`https://wa.me/6281213925139?text=${encodeURIComponent(text)}`, "_blank");
    if (popup) {
      popup.opener = null;
      setStatus("WhatsApp opened with your message. Review it there, then tap send.");
    } else {
      setStatus("Your browser blocked WhatsApp. Please use the WhatsApp link on this page.");
    }
  };

  return (
    <section id="contact" className="frame bg-masa-cream">
      <div className="max-content gutter">
        <Reveal className="mb-10">
          <h2 className="font-serif text-5xl leading-tight text-masa-blue-deep md:text-6xl">Contact & Location</h2>
          <p className="mt-3 text-lg text-foreground/75">Reach out to book your appointment. We are located in the heart of Sanur.</p>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal direction="right" className="lg:col-span-4">
            <div className="lg:border-r lg:border-masa-sand lg:pr-10">
              {CONTACTS.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.title}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 border-b border-masa-sand py-4 last:border-0"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-masa-sand text-masa-blue-deep transition-colors group-hover:border-masa-blue-light">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-sans text-xl font-semibold text-masa-blue-deep">{contact.title}</span>
                      <span className="break-words text-base text-foreground/75">{contact.value}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.08} className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-masa-sand bg-masa-sand shadow-sm">
              <iframe
                title="MASA Yoga Bali location on Google Maps"
                src="https://www.google.com/maps?q=-8.69634,115.26145&z=15&output=embed"
                className="h-[360px] w-full border-0 md:h-[420px]"
                loading="lazy"
              />
              <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-xl bg-masa-white/95 p-4 shadow-md backdrop-blur-sm sm:max-w-sm">
                <p className="font-sans text-lg font-semibold text-masa-blue-deep">MASA Yoga Bali</p>
                <p className="mt-1 text-sm text-foreground/70">Jalan Kesari II, Sanur, Bali, Indonesia</p>
                <span className="mt-2 flex flex-wrap gap-4 font-sans text-sm font-semibold">
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="text-masa-blue hover:underline">Directions</a>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-masa-blue hover:underline">
                    View larger map <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 text-center">
          <button
            type="button"
            onClick={(event) => {
              returnFocusRef.current = event.currentTarget;
              setFormOpen(true);
            }}
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-masa-blue px-8 py-3 font-sans text-lg font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-masa-blue-deep"
          >
            Send a Message <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {formOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-masa-blue-deep/80 p-4 backdrop-blur-sm"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              ref={dialogRef}
              initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-3xl bg-masa-white p-6 shadow-2xl md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="contact-dialog-title" className="font-sans text-2xl font-semibold text-masa-blue-deep">Send a message</h3>
                  <p className="mt-1 text-base text-foreground/70">Your enquiry will open in WhatsApp, ready to send.</p>
                </div>
                <button ref={closeRef} type="button" onClick={close} aria-label="Close message form" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-masa-cream text-masa-blue-deep">
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
                <div>
                  <label htmlFor="contact-name" className="font-sans text-sm font-semibold text-masa-blue-deep">Name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required className="mt-1 min-h-12 w-full rounded-xl border border-masa-sand bg-masa-cream px-4 py-3 text-foreground outline-none focus:border-masa-blue focus:ring-2 focus:ring-masa-blue/20" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="font-sans text-sm font-semibold text-masa-blue-deep">Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required className="mt-1 min-h-12 w-full rounded-xl border border-masa-sand bg-masa-cream px-4 py-3 text-foreground outline-none focus:border-masa-blue focus:ring-2 focus:ring-masa-blue/20" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="font-sans text-sm font-semibold text-masa-blue-deep">Message</label>
                  <textarea id="contact-message" name="message" required rows={4} className="mt-1 w-full rounded-xl border border-masa-sand bg-masa-cream px-4 py-3 text-foreground outline-none focus:border-masa-blue focus:ring-2 focus:ring-masa-blue/20" />
                </div>
                <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-masa-blue px-6 py-3 font-sans font-semibold text-white transition-transform hover:scale-[1.02]">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" /> Continue in WhatsApp
                </button>
                <p role="status" aria-live="polite" className="min-h-6 text-sm text-foreground/75">{status}</p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

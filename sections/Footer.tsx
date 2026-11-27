import Image from "next/image";
import { Camera, Mail, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SECTIONS } from "@/lib/sections";

export function Footer() {
  return (
    <footer className="bg-masa-cream text-masa-blue-deep">
      <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-12 w-full text-masa-blue/35">
        <path d="M0 22 C220 58 390 -8 650 22 C890 52 1110 6 1440 28" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <Reveal className="max-content gutter pb-8">
        <div className="grid items-center gap-8 border-b border-masa-sand pb-8 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-10">
          <a href="#hero" aria-label="Back to MASA Yoga Bali home" className="mx-auto shrink-0 lg:mx-0">
            <Image src="/images/logo-color.webp" alt="MASA Yoga Bali" width={140} height={64} className="h-14 w-auto object-contain" />
          </a>

          <p className="max-w-sm text-center text-base leading-relaxed text-foreground/75 lg:border-l lg:border-masa-sand lg:pl-8 lg:text-left">
            Flow, alignment and functional yoga practice in sunny Sanur, Bali.
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-sans text-base lg:justify-start">
            {SECTIONS.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-10 items-center text-foreground/75 transition-colors hover:text-masa-blue">
                {section.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-2 lg:items-start lg:border-l lg:border-masa-sand lg:pl-8">
            <a href="https://www.instagram.com/masayogabali/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-foreground/75 transition-colors hover:text-masa-blue">
              <Camera aria-hidden="true" className="h-5 w-5" /> Instagram
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=-8.69634,115.26145" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-foreground/75 transition-colors hover:text-masa-blue">
              <MapPin aria-hidden="true" className="h-5 w-5" /> Jalan Kesari II, Sanur, Bali
            </a>
            <span className="flex flex-wrap justify-center gap-4">
              <a href="mailto:ronbrooks1958@gmail.com" aria-label="Email MASA Yoga Bali" className="inline-flex min-h-10 items-center gap-2 text-foreground/75 transition-colors hover:text-masa-blue">
                <Mail aria-hidden="true" className="h-5 w-5" /> Email
              </a>
              <a href="https://wa.me/6281213925139" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-foreground/75 transition-colors hover:text-masa-blue">
                <MessageCircle aria-hidden="true" className="h-5 w-5" /> WhatsApp
              </a>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-center text-sm text-foreground/65 md:flex-row md:items-center md:justify-between">
          <p>© 2024 MASA Yoga Bali</p>
          <p>Family-run yoga shala in Sanur.</p>
        </div>
      </Reveal>
    </footer>
  );
}

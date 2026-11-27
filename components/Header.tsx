"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(SECTIONS.map((s) => s.id));
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 h-[5.5rem] transition-colors duration-300 ${
        scrolled || open ? "bg-masa-white/95 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <a
          href="#hero"
          onClick={closeMenu}
          aria-label="MASA Yoga Bali home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/logo-color.webp"
            alt="MASA Yoga Bali"
            width={100}
            height={46}
            className="h-10 w-auto shrink-0 object-contain"
            priority
          />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-[5px] lg:flex">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`relative px-2 py-2 font-sans text-base font-medium tracking-wide transition-colors ${
                activeId === section.id ? "text-masa-blue" : "text-foreground/80 hover:text-masa-blue"
              }`}
            >
              {section.label}
              {activeId === section.id && (
                <span className="absolute inset-x-2 bottom-0 h-[2px] bg-masa-blue-light" />
              )}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-[5px] min-h-11 whitespace-nowrap rounded-full bg-masa-blue px-5 py-2.5 font-sans text-base font-semibold text-white transition-transform hover:scale-105"
          >
            Book a Class
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
        >
          {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          ref={menuRef}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-[5.5rem] border-b border-masa-sand bg-masa-white/95 px-[5px] py-[5px] shadow-lg backdrop-blur-md lg:hidden"
        >
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={closeMenu}
              className={`flex min-h-11 items-center px-2 font-sans text-base font-medium ${
                activeId === section.id ? "text-masa-blue" : "text-foreground/80"
              }`}
            >
              {section.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-[5px] flex min-h-11 items-center justify-center rounded-full bg-masa-blue px-5 py-3 text-center font-sans text-base font-semibold text-white"
          >
            Book a Class
          </a>
        </nav>
      )}
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block bg-ink text-paper/80 text-[12.5px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-copper-400 animate-pulsedot" />
            <span className="tracking-wide">{site.hours}</span>
          </div>
          <div className="flex items-center gap-5 tracking-wide">
            <span>{site.address}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>Financing Available</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-paper/95 backdrop-blur border-line py-2.5"
            : "bg-paper border-transparent py-4"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <a href="#top" className="shrink-0">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] tracking-wide font-medium text-ink/70 hover:text-copper-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="hidden md:inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-copper-600"
            >
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 text-ink"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-paper transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-ink text-lg font-display py-3.5 border-b border-line"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 bg-ink px-6 py-4 text-base font-medium tracking-wide text-paper"
          >
            <Phone className="h-5 w-5" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

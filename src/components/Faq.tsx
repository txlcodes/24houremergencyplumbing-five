"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import Reveal from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-white">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="kicker text-copper-600">Good to Know</p>
          <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule center">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal className="mt-14 border-t border-line" delay={1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="text-xl font-display text-ink">{f.q}</span>
                  <span
                    className={`grid place-items-center h-8 w-8 shrink-0 border transition-all ${
                      isOpen
                        ? "bg-copper-500 border-copper-500 text-white rotate-45"
                        : "border-line text-ink"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-[15px] leading-relaxed text-stone max-w-2xl">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

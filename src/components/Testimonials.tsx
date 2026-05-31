"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) =>
    setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="py-28 bg-white">
      <div className="container-x max-w-4xl text-center">
        <p className="kicker text-copper-600">Reviews</p>
        <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule center">
          What Brooklyn says
        </h2>

        <blockquote className="mt-14 font-display text-2xl sm:text-3xl leading-snug text-ink italic">
          &ldquo;{t.text}&rdquo;
        </blockquote>

        <div className="mt-8">
          <div className="font-medium tracking-wide text-ink">{t.name}</div>
          <div className="text-sm text-stone mt-0.5">{t.area}</div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="grid place-items-center h-11 w-11 border border-line text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-sm tracking-widest text-stone">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="grid place-items-center h-11 w-11 border border-line text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

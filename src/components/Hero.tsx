import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Elegant chrome fixtures installed by 24 Hour Emergency Plumber NYC"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="container-x relative z-10 pt-36 pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 border border-copper-500/40 bg-copper-500/10 px-4 py-1.5 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-copper-400 animate-pulsedot" />
            <span className="text-[12px] tracking-[0.2em] uppercase font-medium text-copper-300">
              {site.hours}
            </span>
          </div>

          <h1 className="mt-7 text-paper text-[3rem] leading-[1.0] sm:text-6xl lg:text-7xl font-display">
            Emergency plumbing,
            <br />
            <span className="italic text-copper-300">done properly.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg text-paper/75 leading-relaxed">
            Brooklyn&apos;s trusted 24-hour plumbers. From a burst pipe at
            midnight to a backed-up sewer line, our experienced team arrives
            promptly and works efficiently — with competitive rates and financing
            available.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={site.phoneHref}
              className="group inline-flex items-center justify-center gap-2.5 bg-copper-500 px-8 py-4 text-base font-medium tracking-wide text-white transition-colors hover:bg-copper-600"
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border border-paper/30 px-8 py-4 text-base font-medium tracking-wide text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Our Services
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-paper/70">
            {[
              "Available 24/7, 365 days",
              "Prompt, professional arrival",
              "Competitive rates · financing",
            ].map((b) => (
              <span key={b} className="text-[13px] tracking-wide flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-copper-400" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

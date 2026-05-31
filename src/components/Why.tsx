import Image from "next/image";
import {
  Clock,
  Zap,
  BadgeDollarSign,
  Award,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { reasons, site } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = { Clock, Zap, BadgeDollarSign, Award };

export default function Why() {
  return (
    <section id="why" className="py-28 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/plumber.jpg"
              alt="Experienced 24 Hour Emergency Plumber NYC technician at work"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-px -right-px bg-ink px-8 py-6 text-paper">
            <div className="font-display text-5xl leading-none text-copper-300">24/7</div>
            <div className="mt-2 text-[11px] tracking-[0.2em] uppercase text-paper/70">
              365 days a year
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="kicker text-copper-600">Why Choose Us</p>
            <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule">
              When it can&apos;t wait,
              <br />
              <span className="italic text-copper-500">we&apos;re already on the way.</span>
            </h2>
            <p className="mt-7 text-lg text-stone leading-relaxed">
              Plumbing emergencies don&apos;t keep business hours. Our experienced
              Brooklyn team arrives promptly, works efficiently and treats your
              home with respect — at a fair price.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {reasons.map((r, i) => {
              const Icon = icons[r.icon] ?? Clock;
              return (
                <Reveal key={r.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <span className="grid place-items-center h-12 w-12 border border-line text-copper-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl text-ink">{r.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-stone">
                    {r.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10" delay={2}>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-copper-600"
            >
              <Phone className="h-4 w-4" /> Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

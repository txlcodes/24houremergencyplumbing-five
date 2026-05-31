import Image from "next/image";
import {
  Siren,
  Waves,
  Pipette,
  Flame,
  Wrench,
  ShowerHead,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Siren,
  Waves,
  Pipette,
  Flame,
  Wrench,
  ShowerHead,
};

export default function Services() {
  return (
    <section id="services" className="py-28 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="kicker text-copper-600">What We Do</p>
          <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule">
            A full range of plumbing services
          </h2>
          <p className="mt-7 text-lg text-stone leading-relaxed">
            From the urgent to the planned — our experienced team handles every
            kind of plumbing problem for Brooklyn homes and businesses.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal
                key={s.title}
                delay={((i % 3) + 1) as 1 | 2 | 3}
                className="group bg-paper transition-colors hover:bg-white"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid place-items-center h-11 w-11 bg-paper text-copper-600">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl text-ink">{s.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-stone group-hover:text-copper-600 transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

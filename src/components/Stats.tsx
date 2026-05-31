import { stats } from "@/lib/site";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="bg-ink py-16">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
            className="text-center"
          >
            <div className="font-display text-4xl sm:text-5xl text-copper-300">
              {s.value}
            </div>
            <div className="mt-2 text-[11px] tracking-[0.2em] uppercase text-paper/55">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

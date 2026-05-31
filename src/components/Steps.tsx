import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <section id="process" className="py-28 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="kicker text-copper-600">How It Works</p>
          <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule center">
            Help in four simple steps
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
          {steps.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="bg-paper p-8 transition-colors hover:bg-white"
            >
              <div className="font-display text-3xl text-copper-500">{p.step}</div>
              <div className="mt-3 h-px w-8 bg-line" />
              <h3 className="mt-4 text-xl text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-stone">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { areas, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Areas() {
  return (
    <section id="areas" className="py-28 bg-paper overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="kicker text-copper-600">Service Area</p>
          <h2 className="mt-4 text-4xl sm:text-5xl text-ink serif-rule">
            Proudly serving all of Brooklyn
          </h2>
          <p className="mt-7 text-lg text-stone leading-relaxed max-w-lg">
            Based at 915 43rd Street, we reach every Brooklyn neighborhood
            promptly — and serve the wider NYC area around the clock.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 border border-line bg-white px-4 py-2 text-sm text-ink transition-colors hover:border-copper-400 hover:text-copper-700"
              >
                <MapPin className="h-3.5 w-3.5 text-copper-500" />
                {a}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 border border-line bg-white p-5">
            <div className="flex-1">
              <div className="kicker text-copper-600 text-[10px]">Our Location</div>
              <div className="mt-1.5 font-medium text-ink">{site.address}</div>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-copper-600"
            >
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal className="relative" delay={1}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/brooklyn.jpg"
              alt="New York City — 24 Hour Emergency Plumber NYC service area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <div className="bg-paper/95 backdrop-blur p-5 flex items-center gap-3">
                <span className="grid place-items-center h-11 w-11 bg-copper-500 text-white shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-medium text-ink">{site.name}</div>
                  <div className="text-sm text-stone">{site.hours}</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

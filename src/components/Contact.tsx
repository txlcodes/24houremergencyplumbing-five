"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, BadgeDollarSign, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

const details = [
  { icon: Phone, label: "Call 24/7", value: site.phone, href: site.phoneHref },
  { icon: MapPin, label: "Location", value: site.address, href: site.mapsHref },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: BadgeDollarSign, label: "Payment", value: "Financing Available" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-28 bg-paper">
      <div className="container-x grid lg:grid-cols-2 gap-0 border border-line">
        {/* Left */}
        <div className="bg-ink p-10 sm:p-14 text-paper">
          <p className="kicker text-copper-300">Get In Touch</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display">
            Got an emergency?
            <br />
            <span className="italic text-copper-300">Call us now.</span>
          </h2>
          <p className="mt-6 text-paper/70 max-w-md leading-relaxed">
            Day or night, a real person answers and an experienced plumber is on
            the way. Competitive rates, financing available.
          </p>

          <a
            href={site.phoneHref}
            className="mt-8 inline-flex items-center gap-3 bg-copper-500 px-8 py-4 text-lg font-medium tracking-wide text-white transition-colors hover:bg-copper-600"
          >
            <Phone className="h-5 w-5" /> {site.phone}
          </a>

          <div className="mt-12 grid sm:grid-cols-2 gap-8">
            {details.map((d) => {
              const inner = (
                <div className="flex items-start gap-3">
                  <d.icon className="h-5 w-5 text-copper-300 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-paper/50">
                      {d.label}
                    </div>
                    <div className="mt-1 text-sm text-paper">{d.value}</div>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="hover:opacity-80 transition-opacity">
                  {inner}
                </a>
              ) : (
                <div key={d.label}>{inner}</div>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-10 sm:p-14">
          {sent ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-copper-500" />
              <h3 className="mt-5 text-3xl font-display text-ink">Thank you</h3>
              <p className="mt-3 text-stone max-w-sm">
                We&apos;ll be in touch shortly. For an active emergency, call{" "}
                <a href={site.phoneHref} className="text-copper-600 font-medium">
                  {site.phone}
                </a>{" "}
                — we&apos;re available right now.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <h3 className="text-3xl font-display text-ink">Request service</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" placeholder="Jane Smith" required />
                <Field label="Phone" name="phone" type="tel" placeholder="(347) 555-0123" required />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  Service Needed
                </label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-copper-400 focus:bg-white"
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe the issue…"
                  className="w-full border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-copper-400 focus:bg-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-ink px-6 py-4 text-sm font-medium tracking-[0.15em] uppercase text-paper transition-colors hover:bg-copper-600"
              >
                Request Service
              </button>
              <p className="text-center text-xs text-stone">
                Available 24/7 · Competitive rates · Financing available
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
        {label} {required && <span className="text-copper-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-copper-400 focus:bg-white"
      />
    </div>
  );
}

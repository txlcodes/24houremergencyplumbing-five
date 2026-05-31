import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingCall() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Call ${site.phone}`}
      className="lg:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-copper-500 px-5 py-4 font-medium tracking-wide text-white shadow-[0_12px_30px_-8px_rgba(185,114,47,0.9)] active:scale-95 transition-transform"
    >
      <span className="absolute inset-0 bg-copper-500 animate-ping opacity-25" />
      <Phone className="h-5 w-5 relative" />
      <span className="relative text-sm">Call 24/7</span>
    </a>
  );
}

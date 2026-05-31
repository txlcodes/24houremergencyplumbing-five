"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Phone,
  MessageSquare,
  ChevronLeft,
} from "lucide-react";
import { site } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };
type Step =
  | "menu"
  | "emergency"
  | "services"
  | "pricing"
  | "areas"
  | "lead-name"
  | "lead-phone"
  | "lead-issue"
  | "done";

const QUICK = [
  { key: "emergency", label: "🚨 I have an emergency" },
  { key: "book", label: "📅 Book a visit" },
  { key: "services", label: "🔧 What you fix" },
  { key: "pricing", label: "💲 Rates & financing" },
  { key: "human", label: "📞 Talk to a human" },
];

const smsHref = "sms:+13474620214";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("menu");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "👋 Hello! We're 24 Hour Emergency Plumber NYC — available right now in Brooklyn, 24/7. How can we help?",
    },
  ]);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ name: "", phone: "", issue: "" });
  const [unread, setUnread] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [msgs, step]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);
  const botSay = (text: string) => setMsgs((p) => [...p, { from: "bot", text }]);

  function openChat() {
    setOpen(true);
    setUnread(false);
  }

  function handleQuick(key: string, label: string) {
    push({ from: "user", text: label });
    switch (key) {
      case "emergency":
        setStep("emergency");
        botSay(
          "We handle plumbing emergencies any hour — burst pipes, flooding, sewer backups and more. The fastest help is a phone call: we answer 24/7 and arrive promptly. Tap to call below, or leave your details and we'll call you."
        );
        break;
      case "services":
        setStep("services");
        botSay(
          "We do emergency repairs, drain cleaning, sewer service, water heaters, pipe repair & re-piping, and fixtures — for homes and businesses across Brooklyn. Want us to take a look at your issue?"
        );
        break;
      case "pricing":
        setStep("pricing");
        botSay(
          "We offer competitive, upfront rates — plus financing options to help with larger repairs. The exact price depends on the job, so the best next step is a quick visit. Shall we set that up?"
        );
        break;
      case "areas":
        setStep("areas");
        botSay(
          "We're based at 915 43rd St and serve all of Brooklyn — Borough Park, Sunset Park, Bay Ridge, Park Slope, Williamsburg and beyond, plus the wider NYC area. Are you in Brooklyn?"
        );
        break;
      case "book":
        setStep("lead-name");
        botSay("Of course — let's get you scheduled. What's your name?");
        break;
      case "human":
        setStep("menu");
        botSay(
          "You've got it — the fastest way to a real person is by phone, 24/7. Tap below, or leave your details and we'll reach out."
        );
        break;
    }
  }

  function startLead() {
    setStep("lead-name");
    botSay("Wonderful — what's your name?");
  }

  function handleSend() {
    const val = input.trim();
    if (!val) return;
    push({ from: "user", text: val });
    setInput("");

    if (step === "lead-name") {
      setLead((l) => ({ ...l, name: val }));
      setStep("lead-phone");
      botSay(`Thank you, ${val}. What's the best number to reach you?`);
    } else if (step === "lead-phone") {
      setLead((l) => ({ ...l, phone: val }));
      setStep("lead-issue");
      botSay("Got it. Briefly, what's the plumbing issue?");
    } else if (step === "lead-issue") {
      setLead((l) => ({ ...l, issue: val }));
      setStep("done");
      botSay(
        "Perfect — thank you. Your request is in and we'll reach out promptly. For an active emergency, call or text us right now with the buttons below — we're available 24/7."
      );
    } else {
      botSay(
        "Thank you! For the quickest help, tap an option above or call us directly below — we're available 24/7."
      );
    }
  }

  const showInput = step.startsWith("lead-");
  const inLeadFlow = step.startsWith("lead-") || step === "done";

  return (
    <>
      <button
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label="Open chat"
        className="fixed bottom-5 left-5 z-50 grid place-items-center h-14 w-14 bg-copper-500 text-white shadow-[0_12px_30px_-8px_rgba(185,114,47,0.9)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {unread && !open && (
          <span className="absolute -top-1 -right-1 grid place-items-center h-5 w-5 rounded-full bg-ink text-[11px] font-bold text-copper-300 ring-2 ring-paper">
            1
          </span>
        )}
      </button>

      <div
        className={`fixed bottom-24 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-[380px] origin-bottom-left transition-all duration-300 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col overflow-hidden bg-paper shadow-2xl ring-1 ring-ink/10 h-[560px] max-h-[75vh]">
          <div className="bg-ink p-4 text-paper">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 bg-white/10">
                <MessageCircle className="h-5 w-5 text-copper-300" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg">Emergency Plumber NYC</div>
                <div className="flex items-center gap-1.5 text-xs text-copper-300">
                  <span className="h-2 w-2 rounded-full bg-copper-400 animate-pulsedot" />
                  Online now · open 24/7
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-paper-2/60">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "user"
                      ? "bg-copper-500 text-white"
                      : "bg-white text-ink shadow-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {step === "menu" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q.key}
                    onClick={() => handleQuick(q.key, q.label)}
                    className="border border-line bg-white px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:border-copper-400 hover:text-copper-700"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            {(step === "emergency" ||
              step === "services" ||
              step === "pricing" ||
              step === "areas") && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={startLead}
                  className="bg-copper-500 px-4 py-2 text-[13px] font-medium text-white"
                >
                  ✅ Yes, contact me
                </button>
                <a
                  href={site.phoneHref}
                  className="border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink"
                >
                  📞 Call now
                </a>
                <button
                  onClick={() => {
                    setStep("menu");
                    botSay("Of course — anything else I can help with?");
                  }}
                  className="border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink"
                >
                  ← Menu
                </button>
              </div>
            )}

            {step === "done" && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 bg-copper-500 px-4 py-3 text-sm font-medium text-white col-span-2"
                >
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </a>
                <a
                  href={smsHref}
                  className="flex items-center justify-center gap-2 border border-line bg-white px-4 py-3 text-sm font-medium text-ink col-span-2"
                >
                  <MessageSquare className="h-4 w-4" /> Text us
                </a>
              </div>
            )}
          </div>

          <div className="border-t border-line bg-white px-3 py-2 flex items-center gap-2">
            {inLeadFlow && (
              <button
                onClick={() => {
                  setStep("menu");
                  botSay("Back to the menu — what can I help with?");
                }}
                aria-label="Back to menu"
                className="grid place-items-center h-10 w-10 shrink-0 text-copper-600 hover:bg-paper-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {showInput ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex-1 flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoFocus
                  placeholder={
                    step === "lead-name"
                      ? "Type your name…"
                      : step === "lead-phone"
                      ? "Type your phone…"
                      : "Describe the issue…"
                  }
                  className="flex-1 border border-line bg-paper px-4 py-2.5 text-sm text-ink outline-none focus:border-copper-400 focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid place-items-center h-10 w-10 shrink-0 bg-copper-500 text-white"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <a
                href={site.phoneHref}
                className="flex-1 flex items-center justify-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium tracking-wide text-paper"
              >
                <Phone className="h-4 w-4" /> Call {site.phone} · 24/7
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

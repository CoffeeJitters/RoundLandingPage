"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Section } from "@/components/Section";
import { supabase } from "@/lib/supabaseClient";

const benefits = [
  "Works at multiple bars",
  "Redeem instantly with a QR code",
  "No commitments",
  "Cancel anytime"
];

const steps = [
  "Subscribe for $20/month",
  "Get 4 drink credits",
  "Each credit = 1 free drink",
  "Redeem 1 drink per bar per night",
  "Hop between bars to use more than one in a night"
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    setStatus("idle");

    const { error } = await supabase.from("waitlist").insert({ email });

    if (error) {
      console.error("Error saving waitlist email:", error);
      setStatus("error");
    } else {
      console.log("Clink waitlist email:", email);
      setStatus("success");
    }

    setIsSubmitting(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="text-center">
          <div className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-200 shadow-sm shadow-slate-900/80">
            Clink
            <span className="ml-2 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="ml-1 text-slate-400">Launching soon</span>
          </div>
          <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
            4 Free Drinks Every Month — $20/month
          </h1>
          <p className="mt-4 text-sm text-slate-200 sm:text-base">
            Get your first drink free at participating bars.
            <br />
            1 free drink per bar per night.
            <br />
            Up to 4 drinks every month.
          </p>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Most cocktails cost $12–$18. Clink gives you 4 for $20.
          </p>
        </header>

        <Section className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-4 sm:w-1/2">
            <h2 className="text-base font-semibold text-slate-50 sm:text-lg">
              Join the Waitlist
            </h2>
            <p className="text-sm text-slate-300">
              Be the first to know when Clink is live and get early access at participating bars.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-3 sm:w-1/2"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
              />
              <Button type="submit" fullWidth className="sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? "Joining..." : "Join the Waitlist"}
              </Button>
            </div>
            {status === "success" && (
              <p className="text-xs font-medium text-emerald-400">
                Added to waitlist
              </p>
            )}
            {status === "error" && (
              <p className="text-xs font-medium text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </Section>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Section title="Why Clink?">
            <ul className="mt-2 space-y-3 text-sm text-slate-200">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs text-orange-300 shadow-sm shadow-slate-900/80">
                    •
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="How Clink Works">
            <ol className="mt-2 flex flex-col gap-3 text-sm text-slate-200 md:h-full">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-slate-950 shadow-md shadow-orange-500/40">
                      {index + 1}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="mt-1 h-8 w-px bg-slate-700/70 md:h-10" />
                    )}
                  </div>
                  <p className="pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        <Section className="mt-2 bg-slate-900/70">
          <h2 className="text-center text-base font-semibold text-slate-50 sm:text-lg">
            Launching Soon in These Areas
          </h2>
          <div className="mt-4 flex flex-col items-center gap-3 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:justify-center">
            {["Oceanside", "Carlsbad", "Vista", "North Park"].map((location) => (
              <div
                key={location}
                className="rounded-full border border-slate-700/70 bg-slate-900/80 px-4 py-1.5 shadow-sm shadow-slate-950/70"
              >
                {location}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-slate-300">
            Join <span className="font-semibold text-slate-50">87</span> locals already on the waitlist.
          </p>
        </Section>

        <footer className="mt-4 text-center text-xs text-slate-400">
          Clink is launching soon in San Diego County. Be the first to join.
        </footer>
      </div>
    </main>
  );
}



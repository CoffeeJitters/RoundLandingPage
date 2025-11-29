import type { ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ title, children, className }: SectionProps) {
  return (
    <section className={clsx("rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 sm:p-8 shadow-xl shadow-slate-950/60 backdrop-blur", className)}>
      {title && (
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}



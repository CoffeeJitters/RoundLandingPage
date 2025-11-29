import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={clsx(
        "w-full rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-3 text-sm text-slate-50 placeholder:text-slate-400 shadow-inner shadow-slate-900/60 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/70",
        className
      )}
      {...props}
    />
  );
}



"use client";

import { ReactNode } from "react";

// فیلد ورودی استاندارد پنل ادمین
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

const base =
  "w-full rounded-xl border border-border bg-foreground/5 p-3 text-sm outline-none transition-colors focus:border-primary/60";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${base} ${props.className ?? ""}`} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea {...props} className={`${base} resize-y ${props.className ?? ""}`} />
  );
}

"use client";

import { X } from "lucide-react";
import { useState } from "react";

// ورودی تگ/لیست: با Enter یا کاما آیتم اضافه می‌شود
export function TagInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const v = draft.trim().replace(/,$/, "");
    if (v && !value.includes(v)) onChange([...value, v]);
    setDraft("");
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-foreground/5 p-2">
        {value.map((t) => (
          <span
            key={t}
            className="flex items-center gap-1 rounded-lg bg-primary/15 px-2.5 py-1 text-xs text-primary"
          >
            {t}
            <button type="button" onClick={() => onChange(value.filter((x) => x !== t))}>
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
          onBlur={add}
          placeholder={placeholder ?? "افزودن…"}
          className="min-w-[120px] flex-1 bg-transparent p-1 text-sm outline-none"
        />
      </div>
    </div>
  );
}

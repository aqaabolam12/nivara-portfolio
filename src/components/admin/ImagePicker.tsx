"use client";

import { Upload, Link2, X } from "lucide-react";
import { useRef } from "react";

// انتخاب تصویر: یا با URL یا با آپلود فایل (Base64 در localStorage).
// ساختار آماده است تا بعداً به آپلود واقعی روی سرور/CDN تبدیل شود.
export function ImagePicker({
  label,
  value,
  onChange,
  aspect = "aspect-video",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  aspect?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file); // TODO: جایگزینی با آپلود واقعی به سرور
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* پیش‌نمایش */}
        <div
          className={`relative ${aspect} w-full overflow-hidden rounded-xl border border-border bg-foreground/5 sm:w-40`}
        >
          {value ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt={label}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute left-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-background/80"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="grid h-full place-items-center text-xs text-muted">
              بدون تصویر
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="relative">
            <Link2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={value.startsWith("data:") ? "" : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="آدرس تصویر (URL)"
              dir="ltr"
              className="w-full rounded-xl border border-border bg-foreground/5 p-3 pr-9 text-sm outline-none focus:border-primary/60"
            />
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl btn-ghost py-2.5 text-sm"
          >
            <Upload className="h-4 w-4" /> آپلود فایل
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      </div>
    </div>
  );
}

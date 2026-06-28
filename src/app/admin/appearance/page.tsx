"use client";

import { useState } from "react";
import { Save, Check, RotateCcw, Palette } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ThemeSettings } from "@/lib/types";

// چند پریست آماده برای تغییر سریع حال‌وهوای سایت
const PRESETS: { name: string; theme: Partial<ThemeSettings> }[] = [
  {
    name: "بنفش نئون",
    theme: { primaryColor: "#8b5cf6", secondaryColor: "#3b82f6", backgroundColor: "#070711", cardColor: "#0f0f1e" },
  },
  {
    name: "سبز سایبری",
    theme: { primaryColor: "#10b981", secondaryColor: "#06b6d4", backgroundColor: "#04110d", cardColor: "#0b1a16" },
  },
  {
    name: "صورتی غروب",
    theme: { primaryColor: "#ec4899", secondaryColor: "#f97316", backgroundColor: "#120710", cardColor: "#1e0f1a" },
  },
  {
    name: "آبی اقیانوس",
    theme: { primaryColor: "#3b82f6", secondaryColor: "#8b5cf6", backgroundColor: "#060a16", cardColor: "#0d1426" },
  },
  {
    name: "طلایی لوکس",
    theme: { primaryColor: "#eab308", secondaryColor: "#f59e0b", backgroundColor: "#0d0b04", cardColor: "#1a160b" },
  },
];

const FONTS = ["Vazirmatn", "Almarai", "Lalezar", "Tahoma"];

export default function AdminAppearance() {
  const { data, updateTheme, previewTheme, resetAll } = useSite();
  const [t, setT] = useState<ThemeSettings>(data.theme);
  const [saved, setSaved] = useState(false);

  // هر تغییر را بلافاصله به‌صورت زنده اعمال می‌کند (بدون ذخیره)
  const set = (patch: Partial<ThemeSettings>) => {
    const next = { ...t, ...patch };
    setT(next);
    previewTheme(next);
  };

  const save = () => {
    updateTheme(t);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl">
      <AdminHeader
        title="ظاهر و سیستم تم"
        subtitle="تغییرات به‌صورت زنده روی کل سایت اعمال می‌شوند"
        action={
          <button
            onClick={save}
            className="flex items-center gap-2 btn-primary px-5 py-2.5 text-sm font-semibold"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? "ذخیره شد" : "ذخیره تم"}
          </button>
        }
      />

      {/* پریست‌ها */}
      <section className="card-solid p-6">
        <h2 className="mb-4 flex items-center gap-2 font-bold">
          <Palette className="h-5 w-5 text-primary" /> تم‌های آماده
        </h2>
        <div className="flex flex-wrap gap-3">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => set(p.theme)}
              className="group flex items-center gap-2 rounded-xl border border-border p-2 pl-4 transition-colors hover:border-primary/50"
            >
              <span
                className="h-8 w-8 rounded-lg"
                style={{
                  backgroundImage: `linear-gradient(120deg, ${p.theme.primaryColor}, ${p.theme.secondaryColor})`,
                }}
              />
              <span className="text-sm">{p.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* رنگ‌ها */}
      <section className="card-solid mt-6 grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="col-span-full font-bold">رنگ‌ها</h2>
        <ColorField label="رنگ اصلی (Primary)" value={t.primaryColor} onChange={(v) => set({ primaryColor: v })} />
        <ColorField label="رنگ ثانویه (Secondary)" value={t.secondaryColor} onChange={(v) => set({ secondaryColor: v })} />
        <ColorField label="رنگ پس‌زمینه (Background)" value={t.backgroundColor} onChange={(v) => set({ backgroundColor: v })} />
        <ColorField label="رنگ کارت‌ها (Card)" value={t.cardColor} onChange={(v) => set({ cardColor: v })} />
        <ColorField label="رنگ متن (Text)" value={t.textColor} onChange={(v) => set({ textColor: v })} />
      </section>

      {/* تنظیمات دیگر */}
      <section className="card-solid mt-6 space-y-5 p-6">
        <h2 className="font-bold">چیدمان و افکت‌ها</h2>

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium">گردی گوشه‌ها (Border Radius)</span>
            <span className="text-muted">{t.borderRadius}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={40}
            value={t.borderRadius}
            onChange={(e) => set({ borderRadius: +e.target.value })}
            className="w-full accent-[rgb(var(--color-primary))]"
          />
        </div>

        <Field label="فونت سایت">
          <select
            value={t.fontFamily}
            onChange={(e) => set({ fontFamily: e.target.value })}
            className="w-full rounded-xl border border-border bg-foreground/5 p-3 text-sm outline-none"
          >
            {FONTS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>

        <Toggle
          label="افکت شیشه‌ای (Glassmorphism)"
          checked={t.glassEffect}
          onChange={(v) => set({ glassEffect: v })}
        />
        <Toggle
          label="حالت گرادینت / پس‌زمینه‌ی نئونی"
          checked={t.gradientMode}
          onChange={(v) => set({ gradientMode: v })}
        />
        <Toggle
          label="حالت تاریک (Dark Mode)"
          checked={t.darkMode}
          onChange={(v) => set({ darkMode: v })}
        />
      </section>

      {/* پیش‌نمایش زنده */}
      <section className="mt-6">
        <h2 className="mb-3 font-bold">پیش‌نمایش زنده</h2>
        <div className="glass p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-theme bg-brand-gradient text-white font-extrabold">
              N
            </span>
            <div>
              <p className="font-bold text-gradient">{data.brand.brandName}</p>
              <p className="text-sm text-muted">نمونه‌ی متن با تم فعلی</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn-primary px-5 py-2.5 text-sm font-semibold">دکمه‌ی اصلی</button>
            <button className="btn-ghost px-5 py-2.5 text-sm font-semibold">دکمه‌ی فرعی</button>
            <span className="rounded-full bg-primary/15 px-3 py-1.5 text-sm text-primary">برچسب</span>
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            if (confirm("بازگردانی همه‌ی تنظیمات و محتوا به حالت اولیه؟")) {
              resetAll();
              setT(data.theme);
            }
          }}
          className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm text-red-400 hover:bg-red-500/10"
        >
          <RotateCcw className="h-4 w-4" /> بازگردانی به حالت اولیه
        </button>

        <button
          onClick={save}
          className="flex items-center gap-2 btn-primary px-6 py-3 font-semibold shadow-glow"
        >
          {saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
          {saved ? "ذخیره شد" : "ذخیره تم"}
        </button>
      </div>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-foreground/5 p-3">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{label}</p>
        <input
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-xs text-muted outline-none"
        />
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between"
    >
      <span className="text-sm font-medium">{label}</span>
      <span
        className={`relative h-7 w-12 rounded-full transition-colors ${
          checked ? "bg-brand-gradient" : "bg-foreground/15"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
            checked ? "left-1" : "left-6"
          }`}
        />
      </span>
    </button>
  );
}

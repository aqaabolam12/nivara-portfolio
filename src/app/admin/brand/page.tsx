"use client";

import { useState } from "react";
import { Save, Check } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { Brand } from "@/lib/types";

export default function AdminBrand() {
  const { data, updateBrand, updateTheme } = useSite();
  const [b, setB] = useState<Brand>(data.brand);
  const [primary, setPrimary] = useState(data.theme.primaryColor);
  const [secondary, setSecondary] = useState(data.theme.secondaryColor);
  const [saved, setSaved] = useState(false);

  const save = () => {
    updateBrand(b);
    updateTheme({ primaryColor: primary, secondaryColor: secondary });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl">
      <AdminHeader
        title="تنظیمات برند"
        subtitle="نام، لوگو، تصاویر و رنگ‌های اصلی برند شما"
        action={
          <button
            onClick={save}
            className="flex items-center gap-2 btn-primary px-5 py-2.5 text-sm font-semibold"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? "ذخیره شد" : "ذخیره"}
          </button>
        }
      />

      <section className="card-solid space-y-4 p-6">
        <h2 className="font-bold">هویت برند</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="نام برند">
            <Input value={b.brandName} onChange={(e) => setB({ ...b, brandName: e.target.value })} />
          </Field>
          <Field label="متن لوگو" hint="معمولاً همان نام برند">
            <Input value={b.logoText} onChange={(e) => setB({ ...b, logoText: e.target.value })} />
          </Field>
        </div>
        <Field label="معرفی کوتاه برند (Tagline)">
          <Textarea
            rows={2}
            value={b.tagline}
            onChange={(e) => setB({ ...b, tagline: e.target.value })}
          />
        </Field>
      </section>

      <section className="card-solid mt-6 space-y-5 p-6">
        <h2 className="font-bold">تصاویر برند</h2>
        <ImagePicker
          label="لوگوی سایت"
          value={b.logoImage}
          onChange={(v) => setB({ ...b, logoImage: v })}
          aspect="aspect-[3/1]"
        />
        <ImagePicker
          label="آیکون سایت / Favicon"
          value={b.favicon}
          onChange={(v) => setB({ ...b, favicon: v })}
          aspect="aspect-square"
        />
        <ImagePicker
          label="تصویر Hero صفحه‌ی اصلی"
          value={b.heroImage}
          onChange={(v) => setB({ ...b, heroImage: v })}
          aspect="aspect-square"
        />
        <ImagePicker
          label="تصویر پروفایل / آواتار"
          value={b.profileImage}
          onChange={(v) => setB({ ...b, profileImage: v })}
          aspect="aspect-square"
        />
      </section>

      <section className="card-solid mt-6 space-y-4 p-6">
        <h2 className="font-bold">رنگ‌های اصلی برند</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <ColorRow label="رنگ اصلی" value={primary} onChange={setPrimary} />
          <ColorRow label="رنگ ثانویه" value={secondary} onChange={setSecondary} />
        </div>
        <div
          className="h-16 rounded-xl"
          style={{
            backgroundImage: `linear-gradient(120deg, ${primary}, ${secondary})`,
          }}
        />
        <p className="text-xs text-muted">
          برای تنظیمات کامل‌تر تم (پس‌زمینه، کارت‌ها، گردی گوشه‌ها و…) به بخش «ظاهر و تم» بروید.
        </p>
      </section>

      <div className="sticky bottom-4 mt-6 flex justify-end">
        <button
          onClick={save}
          className="flex items-center gap-2 btn-primary px-6 py-3 font-semibold shadow-glow"
        >
          {saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
          {saved ? "ذخیره شد" : "ذخیره تغییرات"}
        </button>
      </div>
    </div>
  );
}

function ColorRow({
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
      <div className="flex-1">
        <p className="text-sm font-medium">{label}</p>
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

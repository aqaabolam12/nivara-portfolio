"use client";

import { useState } from "react";
import { Plus, Trash2, Save, Check } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { TagInput } from "@/components/admin/TagInput";
import { Profile, SocialLink } from "@/lib/types";
import { uid } from "@/lib/storage";

const SOCIAL_ICONS = [
  "github",
  "linkedin",
  "telegram",
  "instagram",
  "twitter",
  "youtube",
  "website",
  "mail",
];

export default function AdminProfile() {
  const { data, updateProfile, setSocials } = useSite();
  const [p, setP] = useState<Profile>(data.profile);
  const [socials, setLocalSocials] = useState<SocialLink[]>(data.socials);
  const [saved, setSaved] = useState(false);

  const save = () => {
    updateProfile(p);
    setSocials(socials);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl">
      <AdminHeader
        title="پروفایل و شبکه‌های اجتماعی"
        subtitle="این اطلاعات در صفحات خانه، درباره‌من و تماس استفاده می‌شوند"
        action={
          <button
            onClick={save}
            className="flex items-center gap-2 btn-primary px-5 py-2.5 text-sm font-semibold"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? "ذخیره شد" : "ذخیره تغییرات"}
          </button>
        }
      />

      {/* اطلاعات اصلی */}
      <section className="card-solid space-y-4 p-6">
        <h2 className="font-bold">اطلاعات اصلی</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="نام کامل">
            <Input value={p.fullName} onChange={(e) => setP({ ...p, fullName: e.target.value })} />
          </Field>
          <Field label="عنوان شغلی">
            <Input value={p.role} onChange={(e) => setP({ ...p, role: e.target.value })} />
          </Field>
          <Field label="ایمیل">
            <Input dir="ltr" value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} />
          </Field>
          <Field label="موقعیت مکانی">
            <Input value={p.location} onChange={(e) => setP({ ...p, location: e.target.value })} />
          </Field>
        </div>
        <Field label="معرفی کوتاه (صفحه‌ی خانه)">
          <Textarea rows={2} value={p.bio} onChange={(e) => setP({ ...p, bio: e.target.value })} />
        </Field>
        <Field label="درباره‌ی من (متن کامل)">
          <Textarea rows={5} value={p.about} onChange={(e) => setP({ ...p, about: e.target.value })} />
        </Field>
        <TagInput
          label="ابزارها و تکنولوژی‌ها"
          value={p.tools}
          onChange={(v) => setP({ ...p, tools: v })}
        />
      </section>

      {/* آمار */}
      <section className="card-solid mt-6 space-y-3 p-6">
        <h2 className="font-bold">آمار (صفحه‌ی خانه)</h2>
        {p.stats.map((s, i) => (
          <div key={i} className="grid grid-cols-[1fr_90px_70px_auto] items-center gap-2">
            <Input
              placeholder="عنوان"
              value={s.label}
              onChange={(e) => {
                const stats = [...p.stats];
                stats[i] = { ...s, label: e.target.value };
                setP({ ...p, stats });
              }}
            />
            <Input
              type="number"
              placeholder="عدد"
              value={s.value}
              onChange={(e) => {
                const stats = [...p.stats];
                stats[i] = { ...s, value: +e.target.value };
                setP({ ...p, stats });
              }}
            />
            <Input
              placeholder="پسوند"
              value={s.suffix ?? ""}
              onChange={(e) => {
                const stats = [...p.stats];
                stats[i] = { ...s, suffix: e.target.value };
                setP({ ...p, stats });
              }}
            />
            <button
              onClick={() => setP({ ...p, stats: p.stats.filter((_, j) => j !== i) })}
              className="grid h-10 w-10 place-items-center rounded-lg border border-border text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          onClick={() => setP({ ...p, stats: [...p.stats, { label: "", value: 0 }] })}
          className="flex items-center gap-1 text-sm text-primary"
        >
          <Plus className="h-4 w-4" /> افزودن آمار
        </button>
      </section>

      {/* مهارت‌ها */}
      <section className="card-solid mt-6 space-y-3 p-6">
        <h2 className="font-bold">مهارت‌ها</h2>
        {p.skills.map((s, i) => (
          <div key={s.id} className="grid grid-cols-[1fr_90px_auto] items-center gap-2">
            <Input
              placeholder="نام مهارت"
              value={s.name}
              onChange={(e) => {
                const skills = [...p.skills];
                skills[i] = { ...s, name: e.target.value };
                setP({ ...p, skills });
              }}
            />
            <Input
              type="number"
              min={0}
              max={100}
              value={s.level}
              onChange={(e) => {
                const skills = [...p.skills];
                skills[i] = { ...s, level: +e.target.value };
                setP({ ...p, skills });
              }}
            />
            <button
              onClick={() => setP({ ...p, skills: p.skills.filter((x) => x.id !== s.id) })}
              className="grid h-10 w-10 place-items-center rounded-lg border border-border text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          onClick={() =>
            setP({ ...p, skills: [...p.skills, { id: uid("s"), name: "", level: 80 }] })
          }
          className="flex items-center gap-1 text-sm text-primary"
        >
          <Plus className="h-4 w-4" /> افزودن مهارت
        </button>
      </section>

      {/* مسیر کاری */}
      <section className="card-solid mt-6 space-y-4 p-6">
        <h2 className="font-bold">مسیر کاری</h2>
        {p.timeline.map((t, i) => (
          <div key={t.id} className="space-y-2 rounded-xl border border-border p-3">
            <div className="grid gap-2 sm:grid-cols-3">
              <Input
                placeholder="سال"
                value={t.year}
                onChange={(e) => {
                  const tl = [...p.timeline];
                  tl[i] = { ...t, year: e.target.value };
                  setP({ ...p, timeline: tl });
                }}
              />
              <Input
                placeholder="عنوان"
                value={t.title}
                onChange={(e) => {
                  const tl = [...p.timeline];
                  tl[i] = { ...t, title: e.target.value };
                  setP({ ...p, timeline: tl });
                }}
              />
              <Input
                placeholder="سازمان"
                value={t.org}
                onChange={(e) => {
                  const tl = [...p.timeline];
                  tl[i] = { ...t, org: e.target.value };
                  setP({ ...p, timeline: tl });
                }}
              />
            </div>
            <Textarea
              rows={2}
              placeholder="توضیحات"
              value={t.description}
              onChange={(e) => {
                const tl = [...p.timeline];
                tl[i] = { ...t, description: e.target.value };
                setP({ ...p, timeline: tl });
              }}
            />
            <button
              onClick={() => setP({ ...p, timeline: p.timeline.filter((x) => x.id !== t.id) })}
              className="flex items-center gap-1 text-xs text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" /> حذف
            </button>
          </div>
        ))}
        <button
          onClick={() =>
            setP({
              ...p,
              timeline: [
                ...p.timeline,
                { id: uid("t"), year: "", title: "", org: "", description: "" },
              ],
            })
          }
          className="flex items-center gap-1 text-sm text-primary"
        >
          <Plus className="h-4 w-4" /> افزودن مرحله
        </button>
      </section>

      {/* شبکه‌های اجتماعی */}
      <section className="card-solid mt-6 space-y-3 p-6">
        <h2 className="font-bold">شبکه‌های اجتماعی</h2>
        {socials.map((s, i) => (
          <div key={s.id} className="grid grid-cols-[120px_1fr_1fr_auto] items-center gap-2">
            <select
              value={s.icon}
              onChange={(e) => {
                const arr = [...socials];
                arr[i] = { ...s, icon: e.target.value };
                setLocalSocials(arr);
              }}
              className="rounded-xl border border-border bg-foreground/5 p-3 text-sm outline-none"
            >
              {SOCIAL_ICONS.map((ic) => (
                <option key={ic} value={ic}>
                  {ic}
                </option>
              ))}
            </select>
            <Input
              placeholder="عنوان"
              value={s.label}
              onChange={(e) => {
                const arr = [...socials];
                arr[i] = { ...s, label: e.target.value };
                setLocalSocials(arr);
              }}
            />
            <Input
              dir="ltr"
              placeholder="آدرس لینک"
              value={s.url}
              onChange={(e) => {
                const arr = [...socials];
                arr[i] = { ...s, url: e.target.value };
                setLocalSocials(arr);
              }}
            />
            <button
              onClick={() => setLocalSocials(socials.filter((x) => x.id !== s.id))}
              className="grid h-10 w-10 place-items-center rounded-lg border border-border text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          onClick={() =>
            setLocalSocials([
              ...socials,
              { id: uid("so"), label: "", url: "", icon: "website" },
            ])
          }
          className="flex items-center gap-1 text-sm text-primary"
        >
          <Plus className="h-4 w-4" /> افزودن شبکه
        </button>
      </section>

      <div className="sticky bottom-4 mt-6 flex justify-end">
        <button
          onClick={save}
          className="flex items-center gap-2 btn-primary px-6 py-3 font-semibold shadow-glow"
        >
          {saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
          {saved ? "ذخیره شد" : "ذخیره همه تغییرات"}
        </button>
      </div>
    </div>
  );
}

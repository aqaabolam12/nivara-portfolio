"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";

export default function ContactPage() {
  const { data } = useSite();
  const { profile, socials } = data;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // ارسال فرم: فعلاً local. ساختار آماده‌ی اتصال به API/سرویس ایمیل است.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: اتصال به endpoint واقعی (مثلاً /api/contact)
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="تماس"
        title="بیایید گفتگو کنیم"
        subtitle="برای همکاری، پروژه یا حتی یک سلام ساده، پیام بدهید."
      />

      <div className="container-x grid gap-8 lg:grid-cols-5">
        {/* اطلاعات تماس */}
        <Reveal className="lg:col-span-2">
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 rounded-theme card-solid p-5 transition-colors hover:border-primary/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-muted">ایمیل</p>
                <p className="font-medium">{profile.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-theme card-solid p-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-muted">موقعیت</p>
                <p className="font-medium">{profile.location}</p>
              </div>
            </div>

            <div className="rounded-theme card-solid p-5">
              <p className="mb-4 text-sm text-muted">شبکه‌های اجتماعی</p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-12 w-12 place-items-center rounded-full btn-ghost text-muted hover:text-primary"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* فرم */}
        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} className="rounded-theme glass p-6 sm:p-8">
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium">نام شما</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-theme card-solid p-3.5 outline-none focus:border-primary/50"
                  placeholder="نام و نام خانوادگی"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">ایمیل</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-theme card-solid p-3.5 outline-none focus:border-primary/50"
                  placeholder="you@example.com"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">پیام</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-theme card-solid p-3.5 outline-none focus:border-primary/50"
                  placeholder="پیام شما…"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex items-center justify-center gap-2 btn-primary py-3.5 font-semibold"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" /> پیام ارسال شد!
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" /> ارسال پیام
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
}

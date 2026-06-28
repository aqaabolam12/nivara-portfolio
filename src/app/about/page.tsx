"use client";

import { motion } from "framer-motion";
import { useSite } from "@/components/providers/SiteProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export default function AboutPage() {
  const { data } = useSite();
  const { profile, brand } = data;

  return (
    <div className="pb-10">
      <PageHeader eyebrow="درباره من" title="معرفی شخصی" />

      {/* معرفی + آواتار */}
      <section className="container-x grid items-center gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-brand-gradient opacity-25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.profileImage}
                alt={profile.fullName}
                className="aspect-square w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <h2 className="text-3xl font-extrabold">{profile.fullName}</h2>
          <p className="mt-2 font-medium text-primary">{profile.role}</p>
          <p className="mt-5 leading-9 text-muted">{profile.about}</p>
          <p className="mt-4 text-sm text-muted">📍 {profile.location}</p>
        </Reveal>
      </section>

      {/* مهارت‌ها */}
      <section className="container-x mt-20">
        <Reveal>
          <h2 className="text-2xl font-bold">مهارت‌ها</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {profile.skills.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted">{s.level}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-brand-gradient"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* مسیر کاری */}
      <section className="container-x mt-20">
        <Reveal>
          <h2 className="text-2xl font-bold">مسیر کاری</h2>
        </Reveal>
        <div className="mt-8 space-y-4">
          {profile.timeline.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <div className="relative rounded-theme card-solid p-6 pr-8">
                <span className="absolute right-0 top-6 h-[calc(100%-3rem)] w-1 rounded-full bg-brand-gradient" />
                <span className="text-sm font-semibold text-primary">{t.year}</span>
                <h3 className="mt-1 text-lg font-bold">
                  {t.title} · <span className="text-muted">{t.org}</span>
                </h3>
                <p className="mt-2 leading-8 text-muted">{t.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ابزارها */}
      <section className="container-x mt-20">
        <Reveal>
          <h2 className="text-2xl font-bold">ابزارها و تکنولوژی‌ها</h2>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {profile.tools.map((t, i) => (
            <Reveal key={t} delay={i * 0.04}>
              <span className="rounded-full border border-border bg-foreground/5 px-5 py-2.5 font-medium transition-colors hover:border-primary/40 hover:text-primary">
                {t}
              </span>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { Hero } from "@/components/home/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { VideoCard } from "@/components/cards/VideoCard";

function ViewAll({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:gap-2"
    >
      مشاهده همه
      <ArrowLeft className="h-4 w-4" />
    </Link>
  );
}

export default function HomePage() {
  const { data } = useSite();

  const recentProjects = [...data.projects]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.createdAt - a.createdAt)
    .slice(0, 3);
  const recentArticles = [...data.articles]
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, 3);
  const recentVideos = [...data.videos]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);

  return (
    <>
      <Hero />
      <StatsSection />

      {/* نمونه‌کارهای اخیر */}
      <section className="container-x py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle
            eyebrow="نمونه‌کارها"
            title="پروژه‌های منتخب اخیر"
            subtitle="گزیده‌ای از کارهایی که با عشق ساخته‌ام."
          />
          <div className="hidden sm:block">
            <ViewAll href="/portfolio" />
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* مقاله‌های اخیر */}
      <section className="container-x py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle
            eyebrow="بلاگ"
            title="آخرین مقاله‌ها"
            subtitle="یافته‌ها و تجربه‌هایم را اینجا می‌نویسم."
          />
          <div className="hidden sm:block">
            <ViewAll href="/articles" />
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentArticles.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.1}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ویدیوهای اخیر */}
      <section className="container-x py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle
            eyebrow="ویدیو"
            title="آخرین ویدیوهای یوتیوب"
            subtitle="آموزش‌ها و نکات کاربردی به‌صورت ویدیویی."
          />
          <div className="hidden sm:block">
            <ViewAll href="/videos" />
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentVideos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.1}>
              <VideoCard video={v} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-theme glass p-10 text-center sm:p-16">
            <div className="absolute -inset-10 -z-10 bg-brand-gradient opacity-20 blur-3xl" />
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              پروژه‌ای در ذهن دارید؟
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              بیایید با هم چیزی فوق‌العاده بسازیم. همین حالا پیام بدهید.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 btn-primary px-8 py-3.5 font-semibold"
            >
              شروع همکاری
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Check } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { Reveal } from "@/components/ui/Reveal";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, ready } = useSite();
  const project = data.projects.find((p) => p.slug === slug);

  if (ready && !project) return notFound();
  if (!project) return <div className="container-x py-32" />;

  return (
    <article className="pb-10">
      <div className="container-x pt-6">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به نمونه‌کارها
        </Link>
      </div>

      {/* هدر */}
      <header className="container-x pt-6">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {project.category}
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 btn-primary px-5 py-2.5 text-sm font-semibold"
            >
              <ExternalLink className="h-4 w-4" /> مشاهده‌ی سایت
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 btn-ghost px-5 py-2.5 text-sm font-semibold"
            >
              <Github className="h-4 w-4" /> کد در گیت‌هاب
            </a>
          )}
        </div>
      </header>

      {/* تصویر بزرگ */}
      <div className="container-x mt-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-theme glass p-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover}
            alt={project.title}
            className="w-full rounded-[calc(var(--radius)-6px)] object-cover"
          />
        </motion.div>
      </div>

      {/* محتوا + ساید */}
      <div className="container-x mt-12 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <h2 className="text-2xl font-bold">درباره‌ی پروژه</h2>
            <div className="mt-4 space-y-4 leading-9 text-muted">
              {project.content.split("\n").filter(Boolean).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          {project.features.length > 0 && (
            <Reveal className="mt-10">
              <h2 className="text-2xl font-bold">ویژگی‌ها</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 rounded-theme card-solid p-4"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {/* ساید: تکنولوژی‌ها */}
        <aside>
          <Reveal>
            <div className="card-solid p-6">
              <h3 className="font-bold">تکنولوژی‌ها</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </aside>
      </div>

      {/* گالری */}
      {project.gallery.length > 0 && (
        <section className="container-x mt-14">
          <Reveal>
            <h2 className="text-2xl font-bold">گالری تصاویر</h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((g, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="overflow-hidden rounded-theme glass p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g}
                    alt={`${project.title} ${i + 1}`}
                    className="aspect-[4/3] w-full rounded-[calc(var(--radius)-6px)] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

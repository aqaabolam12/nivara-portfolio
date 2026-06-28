"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { formatDate, toFa } from "@/lib/format";

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, ready } = useSite();
  const article = data.articles.find((a) => a.slug === slug);

  if (ready && !article) return notFound();
  if (!article) return <div className="container-x py-32" />;

  // مقاله‌های مرتبط بر اساس دسته‌بندی
  const related = data.articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  return (
    <article className="pb-10">
      <div className="container-x pt-6">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به مقاله‌ها
        </Link>
      </div>

      <header className="container-x mx-auto max-w-3xl pt-6 text-center">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {article.category}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {article.title}
        </h1>
        <div className="mt-5 flex items-center justify-center gap-5 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDate(article.publishedAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {toFa(article.readingTime)} دقیقه مطالعه
          </span>
        </div>
      </header>

      <div className="container-x mx-auto mt-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-theme glass p-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover}
            alt={article.title}
            className="w-full rounded-[calc(var(--radius)-6px)] object-cover"
          />
        </motion.div>
      </div>

      {/* متن */}
      <div className="container-x mx-auto mt-10 max-w-3xl">
        <div className="space-y-5 text-lg leading-9 text-muted">
          {article.content.split("\n").filter(Boolean).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {article.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <Badge key={t}>#{t}</Badge>
            ))}
          </div>
        )}
      </div>

      {/* مرتبط */}
      {related.length > 0 && (
        <section className="container-x mt-16">
          <Reveal>
            <h2 className="text-2xl font-bold">مقاله‌های مرتبط</h2>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

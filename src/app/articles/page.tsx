"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";

export default function ArticlesPage() {
  const { data } = useSite();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");

  const categories = useMemo(() => {
    const set = new Set(data.articles.map((a) => a.category));
    return ["همه", ...Array.from(set)];
  }, [data.articles]);

  const filtered = useMemo(() => {
    return data.articles
      .filter((a) => category === "همه" || a.category === category)
      .filter(
        (a) =>
          a.title.includes(query) ||
          a.excerpt.includes(query) ||
          a.tags.some((t) => t.includes(query))
      )
      .sort((a, b) => b.publishedAt - a.publishedAt);
  }, [data.articles, query, category]);

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="بلاگ"
        title="مقاله‌ها"
        subtitle="نوشته‌هایی درباره‌ی توسعه‌ی وب، طراحی و تجربه‌ی کاربری."
      />

      {/* جستجو و فیلتر */}
      <div className="container-x mb-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی مقاله…"
            className="w-full rounded-theme card-solid py-3 pr-12 pl-4 text-sm outline-none focus:border-primary/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                category === c
                  ? "border-primary/40 bg-primary/15 text-foreground"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.08}>
            <ArticleCard article={a} />
          </Reveal>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-20 text-center text-muted">مقاله‌ای یافت نشد.</p>
      )}
    </div>
  );
}

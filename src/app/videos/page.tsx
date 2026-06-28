"use client";

import { useMemo, useState } from "react";
import { useSite } from "@/components/providers/SiteProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoCard } from "@/components/cards/VideoCard";
import { Reveal } from "@/components/ui/Reveal";

export default function VideosPage() {
  const { data } = useSite();
  const [category, setCategory] = useState("همه");

  const categories = useMemo(() => {
    const set = new Set(data.videos.map((v) => v.category));
    return ["همه", ...Array.from(set)];
  }, [data.videos]);

  const filtered = useMemo(
    () =>
      data.videos
        .filter((v) => category === "همه" || v.category === category)
        .sort((a, b) => b.createdAt - a.createdAt),
    [data.videos, category]
  );

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="ویدیو"
        title="ویدیوها"
        subtitle="آموزش‌ها و نکات کاربردی؛ روی هر ویدیو بزنید تا همین‌جا پخش شود."
      />

      <div className="container-x mb-10 flex flex-wrap justify-center gap-2">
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

      <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.08}>
            <VideoCard video={v} />
          </Reveal>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-20 text-center text-muted">ویدیویی یافت نشد.</p>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSite } from "@/components/providers/SiteProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/cards/ProjectCard";

export default function PortfolioPage() {
  const { data } = useSite();
  const [filter, setFilter] = useState("همه");

  // ساخت لیست دسته‌بندی‌ها از روی پروژه‌ها
  const categories = useMemo(() => {
    const set = new Set(data.projects.map((p) => p.category));
    return ["همه", ...Array.from(set)];
  }, [data.projects]);

  const filtered = useMemo(
    () =>
      filter === "همه"
        ? data.projects
        : data.projects.filter((p) => p.category === filter),
    [filter, data.projects]
  );

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="نمونه‌کارها"
        title="پروژه‌های من"
        subtitle="مجموعه‌ای از پروژه‌های واقعی، از وب‌اپلیکیشن تا فروشگاه و لندینگ."
      />

      {/* فیلتر دسته‌بندی */}
      <div className="container-x mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              filter === c ? "text-white" : "text-muted hover:text-foreground"
            }`}
          >
            {filter === c && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 -z-10 rounded-full bg-brand-gradient"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {!(filter === c) && (
              <span className="absolute inset-0 -z-10 rounded-full border border-border" />
            )}
            {c}
          </button>
        ))}
      </div>

      <div className="container-x">
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted">پروژه‌ای یافت نشد.</p>
        )}
      </div>
    </div>
  );
}

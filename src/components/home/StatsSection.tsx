"use client";

import { useSite } from "@/components/providers/SiteProvider";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function StatsSection() {
  const { data } = useSite();
  return (
    <section className="container-x py-12">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {data.profile.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="glass card-hover p-6 text-center">
              <p className="text-4xl font-extrabold text-gradient">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

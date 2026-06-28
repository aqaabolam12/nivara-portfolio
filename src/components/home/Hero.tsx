"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, FolderOpen } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";

export function Hero() {
  const { data } = useSite();
  const { brand, profile } = data;

  return (
    <section className="relative overflow-hidden">
      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* متن */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
          >
            <Sparkles className="h-4 w-4" />
            {brand.tagline}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            سلام، من <span className="text-gradient">{profile.fullName}</span> هستم
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg font-medium text-muted"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-xl text-base leading-8 text-muted"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/portfolio"
              className="flex items-center gap-2 btn-primary px-6 py-3 font-semibold"
            >
              <FolderOpen className="h-5 w-5" />
              مشاهده نمونه‌کارها
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 btn-ghost px-6 py-3 font-semibold"
            >
              ارتباط با من
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>

        {/* تصویر */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-brand-gradient opacity-30 blur-3xl" />
          <div className="relative animate-float">
            <div className="overflow-hidden rounded-[2rem] glass p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.heroImage || brand.profileImage}
                alt={profile.fullName}
                className="aspect-square w-full rounded-[1.5rem] object-cover"
              />
            </div>
            {/* کارت شناور آمار */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-5 -left-5 glass px-5 py-4 shadow-glow"
            >
              <p className="text-2xl font-extrabold text-gradient">
                +{profile.stats[3]?.value ?? 8}
              </p>
              <p className="text-xs text-muted">سال تجربه</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

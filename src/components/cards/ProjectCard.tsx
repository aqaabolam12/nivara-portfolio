"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft, ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group card-solid card-hover overflow-hidden"
    >
      <Link href={`/portfolio/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
          <span className="absolute right-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur">
            {project.category}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/portfolio/${project.slug}`}>
            <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
              {project.title}
            </h3>
          </Link>
          <Link
            href={`/portfolio/${project.slug}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground/5 text-muted transition-colors group-hover:bg-primary group-hover:text-white"
          >
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-muted transition-colors hover:text-primary"
            >
              <ExternalLink className="h-4 w-4" /> مشاهده
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-muted transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4" /> گیت‌هاب
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

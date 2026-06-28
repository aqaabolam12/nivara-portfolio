"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Calendar } from "lucide-react";
import { Article } from "@/lib/types";
import { formatDate, toFa } from "@/lib/format";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group card-solid card-hover overflow-hidden"
    >
      <Link href={`/articles/${article.slug}`}>
        <div className="relative aspect-[16/9] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="absolute right-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur">
            {article.category}
          </span>
        </div>
      </Link>
      <div className="p-5">
        <Link href={`/articles/${article.slug}`}>
          <h3 className="text-lg font-bold leading-8 transition-colors group-hover:text-primary">
            {article.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(article.publishedAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {toFa(article.readingTime)} دقیقه مطالعه
          </span>
        </div>
      </div>
    </motion.article>
  );
}

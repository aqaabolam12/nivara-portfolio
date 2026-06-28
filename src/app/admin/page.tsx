"use client";

import Link from "next/link";
import {
  FolderKanban,
  Newspaper,
  Youtube,
  Star,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { toFa, formatDate } from "@/lib/format";

export default function AdminDashboard() {
  const { data } = useSite();

  const stats = [
    {
      label: "نمونه‌کارها",
      value: data.projects.length,
      icon: FolderKanban,
      href: "/admin/portfolio",
    },
    {
      label: "مقاله‌ها",
      value: data.articles.length,
      icon: Newspaper,
      href: "/admin/articles",
    },
    {
      label: "ویدیوها",
      value: data.videos.length,
      icon: Youtube,
      href: "/admin/videos",
    },
    {
      label: "پروژه‌های ویژه",
      value: data.projects.filter((p) => p.featured).length,
      icon: Star,
      href: "/admin/portfolio",
    },
  ];

  const quick = [
    { label: "نمونه‌کار جدید", href: "/admin/portfolio" },
    { label: "مقاله‌ی جدید", href: "/admin/articles" },
    { label: "ویدیوی جدید", href: "/admin/videos" },
    { label: "تغییر تم سایت", href: "/admin/appearance" },
  ];

  return (
    <div>
      <AdminHeader
        title={`سلام، ${data.profile.fullName} 👋`}
        subtitle="خلاصه‌ی وضعیت محتوای سایت شما"
      />

      {/* کارت‌های آمار */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="card-solid card-hover p-5"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="text-3xl font-extrabold text-gradient">
                {toFa(s.value)}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* دسترسی سریع */}
      <h2 className="mb-4 mt-10 text-lg font-bold">دسترسی سریع</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quick.map((q) => (
          <Link
            key={q.label}
            href={q.href}
            className="flex items-center justify-between rounded-theme glass p-4 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <Plus className="h-4 w-4 text-primary" />
              {q.label}
            </span>
            <ArrowLeft className="h-4 w-4 text-muted" />
          </Link>
        ))}
      </div>

      {/* آخرین محتواها */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card-solid p-5">
          <h3 className="mb-4 font-bold">آخرین نمونه‌کارها</h3>
          <ul className="space-y-3">
            {data.projects.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover}
                  alt=""
                  className="h-10 w-14 rounded-lg object-cover"
                />
                <span className="flex-1 truncate text-sm">{p.title}</span>
                {p.featured && (
                  <Star className="h-4 w-4 fill-primary text-primary" />
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-solid p-5">
          <h3 className="mb-4 font-bold">آخرین مقاله‌ها</h3>
          <ul className="space-y-3">
            {data.articles.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.cover}
                  alt=""
                  className="h-10 w-14 rounded-lg object-cover"
                />
                <span className="flex-1 truncate text-sm">{a.title}</span>
                <span className="shrink-0 text-xs text-muted">
                  {formatDate(a.publishedAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

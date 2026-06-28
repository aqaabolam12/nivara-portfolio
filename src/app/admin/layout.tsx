"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Newspaper,
  Youtube,
  UserCog,
  Palette,
  Sparkles,
  KeyRound,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { AdminGate } from "@/components/admin/AdminGate";
import { logout } from "@/lib/auth";

const NAV = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/portfolio", label: "نمونه‌کارها", icon: FolderKanban },
  { href: "/admin/articles", label: "مقاله‌ها", icon: Newspaper },
  { href: "/admin/videos", label: "ویدیوها", icon: Youtube },
  { href: "/admin/profile", label: "پروفایل و شبکه‌ها", icon: UserCog },
  { href: "/admin/brand", label: "تنظیمات برند", icon: Sparkles },
  { href: "/admin/appearance", label: "ظاهر و تم", icon: Palette },
  { href: "/admin/security", label: "امنیت", icon: KeyRound },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const Sidebar = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <Link href="/" className="mb-6 flex items-center gap-2 px-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-white font-extrabold">
          N
        </span>
        <span className="text-lg font-extrabold text-gradient">Nivara</span>
      </Link>

      {NAV.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary/15 text-foreground border border-primary/30"
                : "text-muted hover:bg-foreground/5 hover:text-foreground"
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}

      <div className="mt-auto space-y-1 border-t border-border pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-foreground"
        >
          <ExternalLink className="h-5 w-5" />
          مشاهده‌ی سایت
        </Link>
        <button
          onClick={() => {
            logout();
            location.href = "/admin";
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-red-400"
        >
          <LogOut className="h-5 w-5" />
          خروج
        </button>
      </div>
    </nav>
  );

  return (
    <AdminGate>
      <div className="min-h-screen lg:grid lg:grid-cols-[270px_1fr]">
        {/* سایدبار دسکتاپ */}
        <aside className="sticky top-0 hidden h-screen border-l border-border bg-card lg:block">
          {Sidebar}
        </aside>

        {/* سایدبار موبایل */}
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <aside className="absolute inset-y-0 right-0 w-72 border-l border-border bg-card">
              {Sidebar}
            </aside>
          </div>
        )}

        <div className="flex min-h-screen flex-col">
          {/* هدر موبایل */}
          <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/80 p-4 backdrop-blur lg:hidden">
            <span className="font-extrabold text-gradient">پنل مدیریت</span>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full btn-ghost"
            >
              <Menu className="h-5 w-5" />
            </button>
          </header>

          <main className="flex-1 p-5 sm:p-8">{children}</main>
        </div>
      </div>
    </AdminGate>
  );
}

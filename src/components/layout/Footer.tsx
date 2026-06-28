"use client";

import Link from "next/link";
import { useSite } from "@/components/providers/SiteProvider";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const { data } = useSite();
  const { brand, socials, profile } = data;

  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="text-2xl font-extrabold text-gradient">
              {brand.logoText || brand.brandName}
            </span>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              {brand.tagline}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-muted">
              {[
                { href: "/portfolio", label: "نمونه‌کارها" },
                { href: "/articles", label: "مقاله‌ها" },
                { href: "/videos", label: "ویدیوها" },
                { href: "/contact", label: "تماس با من" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">ارتباط</h4>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {profile.email}
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full btn-ghost text-muted hover:text-primary"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-glow my-8" />
        <p className="text-center text-xs text-muted">
          © {new Date().getFullYear()} {brand.brandName} — تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}

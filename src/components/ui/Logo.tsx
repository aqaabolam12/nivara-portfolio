"use client";

import Link from "next/link";
import { useSite } from "@/components/providers/SiteProvider";

export function Logo() {
  const { data } = useSite();
  const { logoImage, logoText, brandName } = data.brand;

  return (
    <Link href="/" className="flex items-center gap-2 group">
      {logoImage ? (
        // اگر تصویر لوگو ست شده باشد
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoImage}
          alt={brandName}
          className="h-9 w-auto object-contain"
        />
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-white font-extrabold shadow-glow transition-transform group-hover:scale-110">
          {(logoText || brandName).charAt(0)}
        </span>
      )}
      <span className="text-xl font-extrabold tracking-tight">
        <span className="text-gradient">{logoText || brandName}</span>
      </span>
    </Link>
  );
}

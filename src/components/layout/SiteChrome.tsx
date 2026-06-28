"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

// پوسته‌ی کلی سایت. در مسیرهای /admin نوبار و فوتر عمومی نمایش داده نمی‌شوند
// چون پنل ادمین چیدمان مخصوص خودش را دارد.
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <div className="aurora-bg" aria-hidden />
      <Navbar />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/providers/SiteProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { BrandHead } from "@/components/layout/BrandHead";

export const metadata: Metadata = {
  title: {
    default: "Nivara | پرتفولیو حرفه‌ای",
    template: "%s | Nivara",
  },
  description:
    "پرتفولیوی شخصی Nivara — نمونه‌کارها، مقاله‌ها و ویدیوهای آموزشی در حوزه‌ی طراحی و توسعه‌ی وب.",
  keywords: ["پرتفولیو", "توسعه وب", "طراحی", "Next.js", "Nivara"],
  openGraph: {
    title: "Nivara | پرتفولیو حرفه‌ای",
    description: "نمونه‌کارها، مقاله‌ها و ویدیوهای آموزشی.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <head>
        {/* فونت فارسی Vazirmatn + جایگزین‌ها برای امکان تغییر فونت از پنل */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&family=Almarai:wght@400;700;800&family=Lalezar&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <SiteProvider>
          <BrandHead />
          <SiteChrome>{children}</SiteChrome>
        </SiteProvider>
      </body>
    </html>
  );
}

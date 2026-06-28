import { SiteData } from "./types";

// داده‌های نمونه‌ی اولیه. اولین بار در localStorage نوشته می‌شوند
// و پس از آن از طریق پنل ادمین قابل ویرایش هستند.

const img = (seed: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const seedData: SiteData = {
  brand: {
    brandName: "Nivara",
    logoText: "Nivara",
    logoImage: "",
    favicon: "",
    heroImage: img("nivara-hero", 1000, 1000),
    profileImage: img("nivara-avatar", 600, 600),
    tagline: "طراحی و توسعه‌ی تجربه‌های دیجیتال لوکس",
  },

  theme: {
    primaryColor: "#8b5cf6", // بنفش
    secondaryColor: "#3b82f6", // آبی
    backgroundColor: "#070711",
    cardColor: "#0f0f1e",
    textColor: "#e7e7f4",
    borderRadius: 20,
    glassEffect: true,
    gradientMode: true,
    darkMode: true,
    fontFamily: "Vazirmatn",
  },

  profile: {
    fullName: "آریا نیکنام",
    role: "توسعه‌دهنده‌ی فول‌استک و طراح محصول",
    bio: "سازنده‌ی محصولات وب سریع، زیبا و مقیاس‌پذیر. عاشق جزئیات، انیمیشن نرم و تجربه‌ی کاربری بی‌نقص.",
    about:
      "بیش از هشت سال است که در حوزه‌ی طراحی و توسعه‌ی وب فعالیت می‌کنم. تمرکز من روی ساخت رابط‌های کاربری مدرن، performance بالا و معماری تمیز است. از ایده تا اجرا، کل چرخه‌ی محصول را پوشش می‌دهم؛ از طراحی در فیگما تا پیاده‌سازی فرانت‌اند و بک‌اند. باور دارم که نرم‌افزار خوب، تقاطع زیبایی، سرعت و سادگی است.",
    email: "hello@nivara.dev",
    location: "تهران، ایران",
    skills: [
      { id: "s1", name: "React / Next.js", level: 95 },
      { id: "s2", name: "TypeScript", level: 92 },
      { id: "s3", name: "UI/UX Design", level: 88 },
      { id: "s4", name: "Node.js", level: 85 },
      { id: "s5", name: "Tailwind CSS", level: 96 },
      { id: "s6", name: "Framer Motion", level: 90 },
    ],
    timeline: [
      {
        id: "t1",
        year: "۱۴۰۳ - اکنون",
        title: "سرپرست تیم فرانت‌اند",
        org: "استودیو Nivara",
        description:
          "رهبری تیم محصول و طراحی سیستم دیزاین مشترک برای چند محصول SaaS.",
      },
      {
        id: "t2",
        year: "۱۴۰۰ - ۱۴۰۳",
        title: "توسعه‌دهنده‌ی ارشد",
        org: "شرکت فناوری آرکا",
        description:
          "طراحی و پیاده‌سازی داشبوردهای تحلیلی و پلتفرم‌های پرترافیک.",
      },
      {
        id: "t3",
        year: "۱۳۹۷ - ۱۴۰۰",
        title: "توسعه‌دهنده‌ی وب",
        org: "آژانس دیجیتال پیکسل",
        description: "ساخت وب‌سایت‌ها و فروشگاه‌های اینترنتی سفارشی.",
      },
    ],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "PostgreSQL",
      "Figma",
      "Git",
      "Docker",
    ],
    stats: [
      { label: "پروژه‌ی تکمیل‌شده", value: 120, suffix: "+" },
      { label: "مقاله‌ی منتشرشده", value: 45 },
      { label: "ویدیوی آموزشی", value: 60, suffix: "+" },
      { label: "سال تجربه", value: 8 },
    ],
  },

  socials: [
    { id: "so1", label: "گیت‌هاب", url: "https://github.com", icon: "github" },
    { id: "so2", label: "لینکدین", url: "https://linkedin.com", icon: "linkedin" },
    { id: "so3", label: "تلگرام", url: "https://telegram.org", icon: "telegram" },
    { id: "so4", label: "اینستاگرام", url: "https://instagram.com", icon: "instagram" },
    { id: "so5", label: "توییتر", url: "https://twitter.com", icon: "twitter" },
  ],

  projects: [
    {
      id: "p1",
      title: "پلتفرم تحلیل داده آرکا",
      slug: "arka-analytics",
      description: "داشبورد تحلیلی بلادرنگ با نمودارهای تعاملی و گزارش‌گیری پیشرفته.",
      content:
        "آرکا یک پلتفرم تحلیل داده‌ی سازمانی است که داده‌های میلیون‌ها رویداد را در لحظه پردازش می‌کند. معماری ماژولار، کشینگ هوشمند و رابط کاربری روان از ویژگی‌های کلیدی این محصول هستند. تمرکز ویژه روی performance و دسترس‌پذیری بوده است.",
      cover: img("arka", 1200, 800),
      gallery: [img("arka-1"), img("arka-2"), img("arka-3")],
      features: [
        "نمودارهای بلادرنگ",
        "گزارش‌گیری سفارشی",
        "کنترل دسترسی نقش‌محور",
        "حالت تاریک و روشن",
      ],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
      category: "وب اپلیکیشن",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true,
      createdAt: Date.parse("2024-11-01"),
    },
    {
      id: "p2",
      title: "فروشگاه دیجیتال لوکس",
      slug: "luxe-store",
      description: "تجربه‌ی خرید آنلاین مدرن با انیمیشن‌های ظریف و پرداخت سریع.",
      content:
        "یک فروشگاه اینترنتی لاکچری با تمرکز بر تجربه‌ی کاربری. سبد خرید زنده، فیلتر هوشمند محصولات و صفحه‌ی پرداخت بهینه‌شده برای نرخ تبدیل بالا.",
      cover: img("luxe", 1200, 800),
      gallery: [img("luxe-1"), img("luxe-2"), img("luxe-3")],
      features: ["سبد خرید زنده", "فیلتر هوشمند", "پرداخت یک‌مرحله‌ای"],
      technologies: ["React", "Node.js", "Stripe", "Framer Motion"],
      category: "فروشگاهی",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true,
      createdAt: Date.parse("2024-09-15"),
    },
    {
      id: "p3",
      title: "اپلیکیشن مدیریت وظایف",
      slug: "taskflow",
      description: "ابزار مدیریت پروژه با برد کانبان، همکاری تیمی و حالت آفلاین.",
      content:
        "تسک‌فلو یک اپلیکیشن مدیریت پروژه است که با تمرکز بر سادگی و سرعت طراحی شده. پشتیبانی از drag & drop، همگام‌سازی آفلاین و اعلان‌های بلادرنگ.",
      cover: img("taskflow", 1200, 800),
      gallery: [img("task-1"), img("task-2")],
      features: ["برد کانبان", "همکاری تیمی", "حالت آفلاین"],
      technologies: ["Next.js", "TypeScript", "Tailwind"],
      category: "وب اپلیکیشن",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true,
      createdAt: Date.parse("2024-07-20"),
    },
    {
      id: "p4",
      title: "وب‌سایت معماری مینیمال",
      slug: "minimal-arch",
      description: "سایت معرفی استودیوی معماری با گالری تمام‌صفحه و اسکرول سینمایی.",
      content:
        "وب‌سایتی برای یک استودیوی معماری با تمرکز بر تصاویر تمام‌صفحه، تایپوگرافی درشت و انیمیشن‌های اسکرول سینمایی.",
      cover: img("arch", 1200, 800),
      gallery: [img("arch-1"), img("arch-2")],
      features: ["گالری تمام‌صفحه", "اسکرول سینمایی", "بهینه برای موبایل"],
      technologies: ["React", "GSAP", "Tailwind"],
      category: "لندینگ",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: false,
      createdAt: Date.parse("2024-05-10"),
    },
  ],

  articles: [
    {
      id: "a1",
      title: "معماری مقیاس‌پذیر در Next.js",
      slug: "scalable-nextjs",
      excerpt: "چطور یک پروژه‌ی بزرگ Next.js را تمیز و قابل نگهداری ساختار دهیم.",
      content:
        "در این مقاله به الگوهای معماری برای پروژه‌های بزرگ Next.js می‌پردازیم. از ساختار پوشه‌ها و جداسازی لایه‌ها گرفته تا مدیریت state و بهینه‌سازی رندر. هدف، ساخت کدی است که با رشد تیم و محصول، همچنان قابل نگهداری بماند.\n\nبخش اول: ساختار پوشه‌ها\nیک ساختار feature-based به شما کمک می‌کند کد مرتبط را کنار هم نگه دارید...\n\nبخش دوم: مدیریت داده\nلایه‌ی داده را از UI جدا کنید تا تعویض منبع داده ساده شود.",
      cover: img("art-next", 1200, 700),
      category: "توسعه وب",
      tags: ["Next.js", "معماری", "React"],
      readingTime: 8,
      publishedAt: Date.parse("2024-12-01"),
    },
    {
      id: "a2",
      title: "هنر انیمیشن در رابط کاربری",
      slug: "ui-animation-art",
      excerpt: "میکرواینترکشن‌ها چطور تجربه‌ی کاربری را به سطح بعدی می‌برند.",
      content:
        "انیمیشن خوب دیده نمی‌شود، حس می‌شود. در این نوشته اصول طراحی میکرواینترکشن و استفاده‌ی درست از Framer Motion را بررسی می‌کنیم؛ از easing مناسب تا زمان‌بندی و هدفمند بودن هر حرکت.",
      cover: img("art-anim", 1200, 700),
      category: "طراحی",
      tags: ["انیمیشن", "UX", "Framer Motion"],
      readingTime: 6,
      publishedAt: Date.parse("2024-10-18"),
    },
    {
      id: "a3",
      title: "TypeScript برای تیم‌های بزرگ",
      slug: "typescript-teams",
      excerpt: "الگوهایی برای نوشتن تایپ‌های تمیز و قابل اشتراک در تیم.",
      content:
        "TypeScript فقط افزودن تایپ نیست؛ ابزاری برای مستندسازی و اطمینان است. در این مقاله الگوهای پیشرفته‌ی تایپ، utility typeها و سازماندهی تایپ‌های مشترک را مرور می‌کنیم.",
      cover: img("art-ts", 1200, 700),
      category: "توسعه وب",
      tags: ["TypeScript", "تیم"],
      readingTime: 7,
      publishedAt: Date.parse("2024-08-30"),
    },
  ],

  videos: [
    {
      id: "v1",
      title: "",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "آموزش ساخت کامپوننت‌های مدرن.",
      category: "آموزش",
      createdAt: Date.parse("2024-11-20"),
    },
    {
      id: "v2",
      title: "",
      youtubeUrl: "https://www.youtube.com/watch?v=O6P86uwfdR0",
      description: "معرفی Framer Motion.",
      category: "آموزش",
      createdAt: Date.parse("2024-10-05"),
    },
    {
      id: "v3",
      title: "",
      youtubeUrl: "https://www.youtube.com/watch?v=jWNo2cChCKo",
      description: "بهینه‌سازی performance در React.",
      category: "نکات",
      createdAt: Date.parse("2024-09-01"),
    },
  ],
};

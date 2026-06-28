// ───────────────────────────────────────────────────────────
// مدل‌های داده (Domain Models)
// همه‌ی موجودیت‌ها id دارند تا لایه‌ی داده بعداً به‌راحتی
// به یک دیتابیس واقعی (Prisma / Postgres و ...) متصل شود.
// ───────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string; // توضیح کوتاه
  content: string; // توضیح کامل (جزئیات)
  cover: string; // تصویر اصلی
  gallery: string[]; // گالری تصاویر
  features: string[]; // ویژگی‌ها
  technologies: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  createdAt: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string; // خلاصه
  content: string; // متن کامل
  cover: string; // تصویر شاخص
  category: string;
  tags: string[];
  readingTime: number; // دقیقه
  publishedAt: number;
}

export interface Video {
  id: string;
  title: string; // در صورت خالی بودن از یوتیوب گرفته می‌شود
  youtubeUrl: string;
  description?: string;
  category: string;
  createdAt: number;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string; // نام آیکون lucide یا کلید شناخته‌شده
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  org: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 0..100
}

export interface Profile {
  fullName: string;
  role: string; // عنوان شغلی
  bio: string; // معرفی کوتاه (Hero)
  about: string; // متن کامل درباره من
  email: string;
  location: string;
  resumeUrl?: string;
  skills: SkillItem[];
  timeline: TimelineItem[];
  tools: string[]; // ابزارها و تکنولوژی‌ها
  stats: { label: string; value: number; suffix?: string }[];
}

// برند و هویت بصری (قابل ویرایش از پنل ادمین)
export interface Brand {
  brandName: string;
  logoText: string;
  logoImage: string; // URL/Base64 - خالی یعنی استفاده از متن
  favicon: string;
  heroImage: string;
  profileImage: string;
  tagline: string; // متن کوتاه معرفی برند
}

// تنظیمات تم (Theme System)
export interface ThemeSettings {
  primaryColor: string; // hex
  secondaryColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  borderRadius: number; // px
  glassEffect: boolean;
  gradientMode: boolean;
  darkMode: boolean;
  fontFamily: string;
}

// کل state سایت که در localStorage ذخیره می‌شود
export interface SiteData {
  projects: Project[];
  articles: Article[];
  videos: Video[];
  socials: SocialLink[];
  profile: Profile;
  brand: Brand;
  theme: ThemeSettings;
}

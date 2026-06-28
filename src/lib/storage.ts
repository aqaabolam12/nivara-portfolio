import { SiteData } from "./types";
import { seedData } from "./seed";

// ───────────────────────────────────────────────────────────
// لایه‌ی ذخیره‌سازی (Persistence Layer)
//
// در حال حاضر از localStorage استفاده می‌کند. این فایل تنها نقطه‌ای
// است که با مکانیزم ذخیره‌سازی صحبت می‌کند؛ برای اتصال به دیتابیس
// واقعی کافی است همین توابع را با فراخوانی API/Prisma جایگزین کنید
// (امضای async از قبل آماده شده است).
// ───────────────────────────────────────────────────────────

const STORAGE_KEY = "nivara:site-data:v1";

export const storage = {
  async load(): Promise<SiteData> {
    if (typeof window === "undefined") return seedData;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
        return seedData;
      }
      // ادغام با seed تا فیلدهای جدید پس از آپدیت نسخه گم نشوند
      const parsed = JSON.parse(raw) as Partial<SiteData>;
      return {
        ...seedData,
        ...parsed,
        profile: { ...seedData.profile, ...parsed.profile },
        brand: { ...seedData.brand, ...parsed.brand },
        theme: { ...seedData.theme, ...parsed.theme },
      };
    } catch {
      return seedData;
    }
  },

  async save(data: SiteData): Promise<void> {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  async reset(): Promise<SiteData> {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    }
    return seedData;
  },
};

// تولید شناسه‌ی یکتا (جایگزین با uuid دیتابیس در آینده)
export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now()
    .toString(36)
    .slice(-4)}`;
}

// تبدیل عنوان فارسی/انگلیسی به slug
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\s‌]+/g, "-")
    .replace(/[^؀-ۿ\w-]+/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

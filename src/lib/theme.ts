import { ThemeSettings } from "./types";

// تبدیل hex به "r g b" برای استفاده در CSS Variable
export function hexToRgbChannels(hex: string): string {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const r = parseInt(h.slice(0, 2), 16) || 0;
  const g = parseInt(h.slice(2, 4), 16) || 0;
  const b = parseInt(h.slice(4, 6), 16) || 0;
  return `${r} ${g} ${b}`;
}

// رنگ روشن برای حالت Light (وقتی darkMode خاموش است)
const LIGHT_OVERRIDES = {
  backgroundColor: "#f5f5fb",
  cardColor: "#ffffff",
  textColor: "#15151f",
};

/**
 * اعمال تنظیمات تم روی :root به‌صورت CSS Variable.
 * هم برای رندر اولیه و هم برای پیش‌نمایش زنده در پنل ادمین استفاده می‌شود.
 */
export function applyTheme(theme: ThemeSettings, root?: HTMLElement) {
  const el = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!el) return;

  const bg = theme.darkMode ? theme.backgroundColor : LIGHT_OVERRIDES.backgroundColor;
  const card = theme.darkMode ? theme.cardColor : LIGHT_OVERRIDES.cardColor;
  const text = theme.darkMode ? theme.textColor : LIGHT_OVERRIDES.textColor;

  el.style.setProperty("--color-primary", hexToRgbChannels(theme.primaryColor));
  el.style.setProperty("--color-secondary", hexToRgbChannels(theme.secondaryColor));
  el.style.setProperty("--color-background", hexToRgbChannels(bg));
  el.style.setProperty("--color-card", hexToRgbChannels(card));
  el.style.setProperty("--color-text", hexToRgbChannels(text));
  el.style.setProperty("--radius", `${theme.borderRadius}px`);
  el.style.setProperty("--font-family", theme.fontFamily);
  el.style.setProperty("--glass-blur", theme.glassEffect ? "16px" : "0px");
  el.style.setProperty("--glass-bg", theme.glassEffect ? "0.55" : "1");

  el.classList.toggle("dark", theme.darkMode);
  el.dataset.gradient = theme.gradientMode ? "on" : "off";
}

// ───────────────────────────────────────────────────────────
// مدیریت رمز عبور پنل ادمین (سمت کلاینت).
// رمز در localStorage به‌صورت Base64 نگه‌داری می‌شود — این «مبهم‌سازی»
// است نه امنیت واقعی. برای پروداکشن باید با احراز هویت سمت سرور
// (هش امن + سشن/JWT) جایگزین شود؛ ساختار توابع برای همین آماده است.
// ───────────────────────────────────────────────────────────

const PW_KEY = "nivara:admin-pw";
const DEFAULT_PASSWORD = "nivara";

export const AUTH_KEY = "nivara:admin-auth";

export function getAdminPassword(): string {
  if (typeof window === "undefined") return DEFAULT_PASSWORD;
  const raw = localStorage.getItem(PW_KEY);
  if (!raw) return DEFAULT_PASSWORD;
  try {
    return atob(raw);
  } catch {
    return DEFAULT_PASSWORD;
  }
}

export function setAdminPassword(pw: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PW_KEY, btoa(pw));
}

export function verifyAdminPassword(input: string): boolean {
  return input === getAdminPassword();
}

export function isAuthed(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "1";
}

export function login(): void {
  sessionStorage.setItem(AUTH_KEY, "1");
}

export function logout(): void {
  sessionStorage.removeItem(AUTH_KEY);
}

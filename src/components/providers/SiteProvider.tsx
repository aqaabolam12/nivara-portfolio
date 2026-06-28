"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import {
  SiteData,
  Project,
  Article,
  Video,
  SocialLink,
  Profile,
  Brand,
  ThemeSettings,
} from "@/lib/types";
import { storage } from "@/lib/storage";
import { seedData } from "@/lib/seed";
import { applyTheme } from "@/lib/theme";

// ───────────────────────────────────────────────────────────
// SiteProvider: تنها منبع حقیقت (Single Source of Truth) سایت.
// داده‌ها را از لایه‌ی ذخیره‌سازی می‌خواند، تم را اعمال می‌کند و
// عملیات CRUD را در اختیار کل اپ می‌گذارد.
// ───────────────────────────────────────────────────────────

interface SiteContextType {
  data: SiteData;
  ready: boolean;
  // theme & brand & profile
  updateTheme: (patch: Partial<ThemeSettings>) => void;
  previewTheme: (patch: Partial<ThemeSettings>) => void; // پیش‌نمایش زنده (بدون ذخیره)
  updateBrand: (patch: Partial<Brand>) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  setSocials: (socials: SocialLink[]) => void;
  // projects
  saveProject: (p: Project) => void;
  deleteProject: (id: string) => void;
  // articles
  saveArticle: (a: Article) => void;
  deleteArticle: (id: string) => void;
  // videos
  saveVideo: (v: Video) => void;
  deleteVideo: (id: string) => void;
  resetAll: () => void;
}

const SiteContext = createContext<SiteContextType | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(seedData);
  const [ready, setReady] = useState(false);

  // بارگذاری اولیه از localStorage
  useEffect(() => {
    storage.load().then((d) => {
      setData(d);
      applyTheme(d.theme);
      setReady(true);
    });
  }, []);

  // هر تغییر در data → ذخیره + اعمال تم
  const persist = useCallback((next: SiteData) => {
    setData(next);
    applyTheme(next.theme);
    storage.save(next);
  }, []);

  // --- Theme ---
  const updateTheme = useCallback(
    (patch: Partial<ThemeSettings>) =>
      setData((prev) => {
        const next = { ...prev, theme: { ...prev.theme, ...patch } };
        applyTheme(next.theme);
        storage.save(next);
        return next;
      }),
    []
  );

  // فقط اعمال بصری بدون ذخیره (برای پیش‌نمایش زنده اسلایدرها)
  const previewTheme = useCallback(
    (patch: Partial<ThemeSettings>) => {
      applyTheme({ ...data.theme, ...patch });
    },
    [data.theme]
  );

  const updateBrand = useCallback(
    (patch: Partial<Brand>) =>
      setData((prev) => {
        const next = { ...prev, brand: { ...prev.brand, ...patch } };
        storage.save(next);
        return next;
      }),
    []
  );

  const updateProfile = useCallback(
    (patch: Partial<Profile>) =>
      setData((prev) => {
        const next = { ...prev, profile: { ...prev.profile, ...patch } };
        storage.save(next);
        return next;
      }),
    []
  );

  const setSocials = useCallback(
    (socials: SocialLink[]) =>
      setData((prev) => {
        const next = { ...prev, socials };
        storage.save(next);
        return next;
      }),
    []
  );

  // --- generic upsert helper ---
  const upsert = <T extends { id: string }>(list: T[], item: T): T[] => {
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx === -1) return [item, ...list];
    const copy = [...list];
    copy[idx] = item;
    return copy;
  };

  const saveProject = useCallback(
    (p: Project) =>
      setData((prev) => {
        const next = { ...prev, projects: upsert(prev.projects, p) };
        storage.save(next);
        return next;
      }),
    []
  );
  const deleteProject = useCallback(
    (id: string) =>
      setData((prev) => {
        const next = { ...prev, projects: prev.projects.filter((x) => x.id !== id) };
        storage.save(next);
        return next;
      }),
    []
  );

  const saveArticle = useCallback(
    (a: Article) =>
      setData((prev) => {
        const next = { ...prev, articles: upsert(prev.articles, a) };
        storage.save(next);
        return next;
      }),
    []
  );
  const deleteArticle = useCallback(
    (id: string) =>
      setData((prev) => {
        const next = { ...prev, articles: prev.articles.filter((x) => x.id !== id) };
        storage.save(next);
        return next;
      }),
    []
  );

  const saveVideo = useCallback(
    (v: Video) =>
      setData((prev) => {
        const next = { ...prev, videos: upsert(prev.videos, v) };
        storage.save(next);
        return next;
      }),
    []
  );
  const deleteVideo = useCallback(
    (id: string) =>
      setData((prev) => {
        const next = { ...prev, videos: prev.videos.filter((x) => x.id !== id) };
        storage.save(next);
        return next;
      }),
    []
  );

  const resetAll = useCallback(() => {
    storage.reset().then((d) => {
      setData(d);
      applyTheme(d.theme);
    });
  }, []);

  return (
    <SiteContext.Provider
      value={{
        data,
        ready,
        updateTheme,
        previewTheme,
        updateBrand,
        updateProfile,
        setSocials,
        saveProject,
        deleteProject,
        saveArticle,
        deleteArticle,
        saveVideo,
        deleteVideo,
        resetAll,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}

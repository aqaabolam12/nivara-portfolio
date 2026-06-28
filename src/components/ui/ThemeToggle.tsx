"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useSite } from "@/components/providers/SiteProvider";

// کلید تغییر حالت دارک/لایت
export function ThemeToggle() {
  const { data, updateTheme } = useSite();
  const isDark = data.theme.darkMode;

  return (
    <button
      onClick={() => updateTheme({ darkMode: !isDark })}
      aria-label="تغییر حالت تاریک و روشن"
      className="relative grid h-10 w-10 place-items-center rounded-full btn-ghost overflow-hidden"
    >
      <motion.span
        key={isDark ? "moon" : "sun"}
        initial={{ y: 12, opacity: 0, rotate: -30 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Moon className="h-5 w-5 text-primary" />
        ) : (
          <Sun className="h-5 w-5 text-primary" />
        )}
      </motion.span>
    </button>
  );
}

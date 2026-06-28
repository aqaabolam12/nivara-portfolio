"use client";

import { useEffect } from "react";
import { useSite } from "@/components/providers/SiteProvider";

// اعمال نام برند و favicon به <head> به‌صورت زنده بعد از تغییر در پنل
export function BrandHead() {
  const { data, ready } = useSite();

  useEffect(() => {
    if (!ready) return;
    if (data.brand.favicon) {
      let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = data.brand.favicon;
    }
  }, [data.brand.favicon, ready]);

  return null;
}

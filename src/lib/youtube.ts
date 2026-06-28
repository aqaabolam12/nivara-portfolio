// استخراج شناسه ویدیو از انواع لینک یوتیوب
export function getYoutubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
    /(?:youtube\.com\/shorts\/)([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  // اگر خود شناسه ۱۱ کاراکتری وارد شده باشد
  if (/^[\w-]{11}$/.test(url)) return url;
  return null;
}

export function getYoutubeThumbnail(url: string): string {
  const id = getYoutubeId(url);
  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : "";
}

export function getYoutubeEmbed(url: string): string {
  const id = getYoutubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : "";
}

/**
 * دریافت عنوان ویدیو از یوتیوب با oEmbed (بدون نیاز به API Key).
 * در صورت خطا null برمی‌گرداند تا UI روی عنوان دستی fallback کند.
 */
export async function fetchYoutubeTitle(url: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(
        url
      )}&format=json`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.title ?? null;
  } catch {
    return null;
  }
}

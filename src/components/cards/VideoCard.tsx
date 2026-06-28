"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { Video } from "@/lib/types";
import {
  getYoutubeThumbnail,
  getYoutubeEmbed,
  fetchYoutubeTitle,
} from "@/lib/youtube";

export function VideoCard({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(video.title);
  const thumb = getYoutubeThumbnail(video.youtubeUrl);
  const embed = getYoutubeEmbed(video.youtubeUrl);

  // اگر عنوان دستی ست نشده باشد، از یوتیوب گرفته می‌شود
  useEffect(() => {
    if (!video.title) {
      fetchYoutubeTitle(video.youtubeUrl).then((t) => t && setTitle(t));
    } else {
      setTitle(video.title);
    }
  }, [video.title, video.youtubeUrl]);

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        className="group card-solid card-hover overflow-hidden"
      >
        <button
          onClick={() => setOpen(true)}
          className="relative block aspect-video w-full overflow-hidden"
        >
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumb}
              alt={title || "video"}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-foreground/5 text-muted">
              لینک نامعتبر
            </div>
          )}
          <div className="absolute inset-0 bg-background/30 transition-opacity group-hover:bg-background/10" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/90 text-white shadow-glow transition-transform group-hover:scale-110">
              <Play className="h-7 w-7 translate-x-0.5" fill="currentColor" />
            </span>
          </span>
        </button>
        <div className="p-5">
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
            {video.category}
          </span>
          <h3 className="mt-3 line-clamp-2 font-bold leading-7">
            {title || "در حال دریافت عنوان…"}
          </h3>
          {video.description && (
            <p className="mt-2 line-clamp-2 text-sm text-muted">
              {video.description}
            </p>
          )}
        </div>
      </motion.div>

      {/* مودال پخش ویدیو */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] grid place-items-center bg-background/85 p-4 backdrop-blur"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-theme glass"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute left-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-background/70 backdrop-blur"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="aspect-video w-full">
                {embed && (
                  <iframe
                    src={`${embed}?autoplay=1`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

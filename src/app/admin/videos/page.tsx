"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Modal } from "@/components/admin/Modal";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { Video } from "@/lib/types";
import { uid } from "@/lib/storage";
import {
  getYoutubeId,
  getYoutubeThumbnail,
  fetchYoutubeTitle,
} from "@/lib/youtube";

const empty = (): Video => ({
  id: uid("v"),
  title: "",
  youtubeUrl: "",
  description: "",
  category: "آموزش",
  createdAt: Date.now(),
});

export default function AdminVideos() {
  const { data, saveVideo, deleteVideo } = useSite();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Video>(empty());
  const [isNew, setIsNew] = useState(true);
  const [fetchedTitle, setFetchedTitle] = useState("");

  const validId = getYoutubeId(draft.youtubeUrl);

  // پیش‌نمایش زنده: گرفتن عنوان از یوتیوب هنگام تغییر لینک
  useEffect(() => {
    if (validId && !draft.title) {
      fetchYoutubeTitle(draft.youtubeUrl).then((t) => setFetchedTitle(t ?? ""));
    } else {
      setFetchedTitle("");
    }
  }, [draft.youtubeUrl, draft.title, validId]);

  const openNew = () => {
    setDraft(empty());
    setIsNew(true);
    setFetchedTitle("");
    setOpen(true);
  };
  const openEdit = (v: Video) => {
    setDraft({ ...v });
    setIsNew(false);
    setOpen(true);
  };
  const save = () => {
    saveVideo(draft);
    setOpen(false);
  };

  return (
    <div>
      <AdminHeader
        title="مدیریت ویدیوها"
        subtitle="فقط کافی است لینک یوتیوب را وارد کنید"
        action={
          <button
            onClick={openNew}
            className="flex items-center gap-2 btn-primary px-4 py-2.5 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" /> ویدیوی جدید
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.videos.map((v) => (
          <div key={v.id} className="card-solid overflow-hidden">
            <div className="aspect-video bg-foreground/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getYoutubeThumbnail(v.youtubeUrl)}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">
                {v.category}
              </span>
              <p className="mt-2 line-clamp-1 text-sm font-medium" dir="ltr">
                {v.title || v.youtubeUrl}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => openEdit(v)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg btn-ghost py-2 text-sm"
                >
                  <Pencil className="h-4 w-4" /> ویرایش
                </button>
                <button
                  onClick={() => confirm("حذف این ویدیو؟") && deleteVideo(v.id)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={isNew ? "افزودن ویدیو" : "ویرایش ویدیو"}
      >
        <div className="space-y-4">
          <Field label="لینک یوتیوب" hint="watch / youtu.be / shorts همگی پشتیبانی می‌شوند">
            <Input
              dir="ltr"
              placeholder="https://www.youtube.com/watch?v=..."
              value={draft.youtubeUrl}
              onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
            />
          </Field>

          {/* پیش‌نمایش زنده */}
          {validId ? (
            <div className="flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getYoutubeThumbnail(draft.youtubeUrl)}
                alt=""
                className="h-16 w-28 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs text-primary">پیش‌نمایش</p>
                <p className="mt-1 line-clamp-2 text-sm font-medium">
                  {draft.title || fetchedTitle || "در حال دریافت عنوان…"}
                </p>
              </div>
            </div>
          ) : (
            draft.youtubeUrl && (
              <p className="text-sm text-red-400">لینک یوتیوب معتبر نیست.</p>
            )
          )}

          <Field label="عنوان دلخواه" hint="خالی بگذارید تا عنوان از یوتیوب گرفته شود">
            <Input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="دسته‌بندی">
              <Input
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              />
            </Field>
          </div>
          <Field label="توضیحات">
            <Textarea
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </Field>

          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setOpen(false)} className="btn-ghost px-5 py-2.5 text-sm">
              انصراف
            </button>
            <button
              onClick={save}
              disabled={!validId}
              className="btn-primary px-6 py-2.5 text-sm font-semibold disabled:opacity-50"
            >
              ذخیره
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Star, ExternalLink, Github } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Modal } from "@/components/admin/Modal";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { TagInput } from "@/components/admin/TagInput";
import { Project } from "@/lib/types";
import { uid, slugify } from "@/lib/storage";

const empty = (): Project => ({
  id: uid("p"),
  title: "",
  slug: "",
  description: "",
  content: "",
  cover: "",
  gallery: [],
  features: [],
  technologies: [],
  category: "",
  liveUrl: "",
  githubUrl: "",
  featured: false,
  createdAt: Date.now(),
});

export default function AdminPortfolio() {
  const { data, saveProject, deleteProject } = useSite();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Project>(empty());
  const [isNew, setIsNew] = useState(true);

  const openNew = () => {
    setDraft(empty());
    setIsNew(true);
    setOpen(true);
  };
  const openEdit = (p: Project) => {
    setDraft({ ...p });
    setIsNew(false);
    setOpen(true);
  };

  const save = () => {
    const final = {
      ...draft,
      slug: draft.slug || slugify(draft.title) || draft.id,
    };
    saveProject(final);
    setOpen(false);
  };

  return (
    <div>
      <AdminHeader
        title="مدیریت نمونه‌کارها"
        subtitle={`${data.projects.length} پروژه`}
        action={
          <button
            onClick={openNew}
            className="flex items-center gap-2 btn-primary px-4 py-2.5 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" /> پروژه‌ی جدید
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.projects.map((p) => (
          <div key={p.id} className="card-solid overflow-hidden">
            <div className="relative aspect-video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.cover} alt={p.title} className="h-full w-full object-cover" />
              {p.featured && (
                <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-background/80 px-2 py-1 text-xs backdrop-blur">
                  <Star className="h-3 w-3 fill-primary text-primary" /> ویژه
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="truncate font-bold">{p.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{p.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => openEdit(p)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg btn-ghost py-2 text-sm"
                >
                  <Pencil className="h-4 w-4" /> ویرایش
                </button>
                <button
                  onClick={() => confirm("حذف این پروژه؟") && deleteProject(p.id)}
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
        title={isNew ? "افزودن نمونه‌کار" : "ویرایش نمونه‌کار"}
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="عنوان">
              <Input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </Field>
            <Field label="دسته‌بندی">
              <Input
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              />
            </Field>
          </div>

          <Field label="توضیح کوتاه">
            <Textarea
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </Field>

          <Field label="توضیحات کامل" hint="هر خط یک پاراگراف">
            <Textarea
              rows={5}
              value={draft.content}
              onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            />
          </Field>

          <ImagePicker
            label="تصویر اصلی"
            value={draft.cover}
            onChange={(v) => setDraft({ ...draft, cover: v })}
          />

          <TagInput
            label="گالری تصاویر (URL)"
            value={draft.gallery}
            onChange={(v) => setDraft({ ...draft, gallery: v })}
            placeholder="آدرس تصویر…"
          />

          <TagInput
            label="تکنولوژی‌ها"
            value={draft.technologies}
            onChange={(v) => setDraft({ ...draft, technologies: v })}
          />
          <TagInput
            label="ویژگی‌ها"
            value={draft.features}
            onChange={(v) => setDraft({ ...draft, features: v })}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="لینک سایت">
              <Input
                dir="ltr"
                value={draft.liveUrl}
                onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
              />
            </Field>
            <Field label="لینک گیت‌هاب">
              <Input
                dir="ltr"
                value={draft.githubUrl}
                onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
              />
            </Field>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
              className="h-5 w-5 accent-[rgb(var(--color-primary))]"
            />
            <span className="text-sm">نمایش به‌عنوان پروژه‌ی ویژه</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setOpen(false)} className="btn-ghost px-5 py-2.5 text-sm">
              انصراف
            </button>
            <button onClick={save} className="btn-primary px-6 py-2.5 text-sm font-semibold">
              ذخیره
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

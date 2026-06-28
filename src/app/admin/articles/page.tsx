"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Modal } from "@/components/admin/Modal";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { ImagePicker } from "@/components/admin/ImagePicker";
import { TagInput } from "@/components/admin/TagInput";
import { Article } from "@/lib/types";
import { uid, slugify } from "@/lib/storage";
import { formatDate, toFa } from "@/lib/format";

const empty = (): Article => ({
  id: uid("a"),
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover: "",
  category: "",
  tags: [],
  readingTime: 5,
  publishedAt: Date.now(),
});

export default function AdminArticles() {
  const { data, saveArticle, deleteArticle } = useSite();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Article>(empty());
  const [isNew, setIsNew] = useState(true);

  const openNew = () => {
    setDraft(empty());
    setIsNew(true);
    setOpen(true);
  };
  const openEdit = (a: Article) => {
    setDraft({ ...a });
    setIsNew(false);
    setOpen(true);
  };
  const save = () => {
    saveArticle({
      ...draft,
      slug: draft.slug || slugify(draft.title) || draft.id,
    });
    setOpen(false);
  };

  return (
    <div>
      <AdminHeader
        title="مدیریت مقاله‌ها"
        subtitle={`${data.articles.length} مقاله`}
        action={
          <button
            onClick={openNew}
            className="flex items-center gap-2 btn-primary px-4 py-2.5 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" /> مقاله‌ی جدید
          </button>
        }
      />

      <div className="card-solid divide-y divide-border">
        {data.articles.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a.cover}
              alt=""
              className="h-14 w-20 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-bold">{a.title}</h3>
              <p className="mt-0.5 text-xs text-muted">
                {a.category} · {formatDate(a.publishedAt)} · {toFa(a.readingTime)} دقیقه
              </p>
            </div>
            <button
              onClick={() => openEdit(a)}
              className="grid h-9 w-9 place-items-center rounded-lg btn-ghost"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => confirm("حذف این مقاله؟") && deleteArticle(a.id)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={isNew ? "افزودن مقاله" : "ویرایش مقاله"}
      >
        <div className="space-y-4">
          <Field label="عنوان">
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
            <Field label="زمان مطالعه (دقیقه)">
              <Input
                type="number"
                value={draft.readingTime}
                onChange={(e) =>
                  setDraft({ ...draft, readingTime: +e.target.value })
                }
              />
            </Field>
          </div>
          <Field label="خلاصه">
            <Textarea
              rows={2}
              value={draft.excerpt}
              onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
            />
          </Field>
          <Field label="متن کامل" hint="هر خط یک پاراگراف">
            <Textarea
              rows={8}
              value={draft.content}
              onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            />
          </Field>
          <ImagePicker
            label="تصویر شاخص"
            value={draft.cover}
            onChange={(v) => setDraft({ ...draft, cover: v })}
          />
          <TagInput
            label="برچسب‌ها"
            value={draft.tags}
            onChange={(v) => setDraft({ ...draft, tags: v })}
          />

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

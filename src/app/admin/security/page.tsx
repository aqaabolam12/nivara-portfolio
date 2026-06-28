"use client";

import { useState } from "react";
import { KeyRound, Save, Check, ShieldAlert } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Field, Input } from "@/components/admin/Field";
import { setAdminPassword, verifyAdminPassword } from "@/lib/auth";

export default function AdminSecurity() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!verifyAdminPassword(current)) {
      setError("رمز عبور فعلی اشتباه است.");
      return;
    }
    if (next.length < 4) {
      setError("رمز جدید باید حداقل ۴ کاراکتر باشد.");
      return;
    }
    if (next !== confirm) {
      setError("رمز جدید و تکرار آن یکسان نیستند.");
      return;
    }

    setAdminPassword(next);
    setCurrent("");
    setNext("");
    setConfirm("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-xl">
      <AdminHeader
        title="امنیت"
        subtitle="تغییر رمز عبور ورود به پنل مدیریت"
      />

      <form onSubmit={submit} className="card-solid space-y-4 p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bold">تغییر رمز عبور</h2>
            <p className="text-xs text-muted">رمز در این مرورگر ذخیره می‌شود</p>
          </div>
        </div>

        <Field label="رمز عبور فعلی">
          <Input
            type="password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            autoComplete="current-password"
          />
        </Field>
        <Field label="رمز عبور جدید">
          <Input
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            autoComplete="new-password"
          />
        </Field>
        <Field label="تکرار رمز عبور جدید">
          <Input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
          />
        </Field>

        {error && (
          <p className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 btn-primary py-3 font-semibold"
        >
          {saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
          {saved ? "رمز با موفقیت تغییر کرد" : "ذخیره رمز جدید"}
        </button>
      </form>

      {/* یادآوری امنیتی */}
      <div className="mt-4 rounded-theme border border-border bg-foreground/5 p-4 text-xs leading-6 text-muted">
        توجه: این احراز هویت سمت کلاینت است و برای محیط واقعی باید با احراز
        هویت سمت سرور (هش امن + سشن) جایگزین شود. توابع لازم در
        <span dir="ltr"> src/lib/auth.ts </span> آماده‌ی توسعه هستند.
      </div>
    </div>
  );
}

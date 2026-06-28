"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { isAuthed, login, verifyAdminPassword } from "@/lib/auth";

// دروازه‌ی ورود پنل ادمین. رمز از طریق بخش «امنیت» قابل تغییر است.
export function AdminGate({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  useEffect(() => {
    setAuthed(isAuthed());
    setChecked(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(pw)) {
      login();
      setAuthed(true);
    } else {
      setErr(true);
    }
  };

  if (!checked) return null;

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center p-4">
        <div className="aurora-bg" aria-hidden />
        <form onSubmit={submit} className="w-full max-w-sm rounded-theme glass p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
            <Lock className="h-6 w-6" />
          </span>
          <h1 className="mt-5 text-2xl font-bold">ورود به پنل مدیریت</h1>
          <p className="mt-2 text-sm text-muted">رمز عبور را وارد کنید</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
              setErr(false);
            }}
            placeholder="رمز عبور"
            className="mt-6 w-full rounded-xl border border-border bg-foreground/5 p-3 text-center outline-none focus:border-primary/60"
            autoFocus
          />
          {err && (
            <p className="mt-2 text-sm text-red-400">رمز عبور اشتباه است</p>
          )}
          <button type="submit" className="mt-4 w-full btn-primary py-3 font-semibold">
            ورود
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}

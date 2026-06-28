import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-8xl font-extrabold text-gradient">۴۰۴</p>
        <h1 className="mt-4 text-2xl font-bold">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
        <p className="mt-2 text-muted">ممکن است حذف شده یا آدرس اشتباه باشد.</p>
        <Link
          href="/"
          className="mt-8 inline-flex btn-primary px-6 py-3 font-semibold"
        >
          بازگشت به خانه
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="max-w-md text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
          404
        </p>
        <h1 className="mt-4 text-4xl font-black">这个页面还没写出来</h1>
        <p className="mt-4 leading-7 text-ink/62">
          先回到首页，继续看 AI、表达和小项目变现的长期记录。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-2xl bg-ink px-6 py-4 font-medium text-white"
        >
          回到首页
        </Link>
      </div>
    </main>
  );
}

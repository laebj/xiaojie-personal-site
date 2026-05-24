"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-ink/10 bg-paper/82 backdrop-blur-xl dark:border-white/10 dark:bg-[#080808]/82">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="text-base font-black tracking-tight dark:text-white"
        >
          杨小杰
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-ink/68 dark:text-white/58 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-ink dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-ocean dark:bg-white dark:text-ink dark:hover:bg-white/85 sm:inline-flex"
          >
            联系我
          </Link>
          <button
            type="button"
            aria-label={open ? "关闭导航" : "打开导航"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink dark:border-white/10 dark:bg-white/5 dark:text-white md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-ink/10 bg-paper px-5 pb-5 dark:border-white/10 dark:bg-[#080808] md:hidden">
          <nav className="mx-auto grid max-w-6xl gap-2 pt-3 text-base">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-ink/75 hover:bg-white dark:text-white/70 dark:hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-ink px-3 py-3 text-center font-medium text-white dark:bg-white dark:text-ink"
            >
              联系我
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

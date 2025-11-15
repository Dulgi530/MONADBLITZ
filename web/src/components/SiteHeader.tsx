"use client";

import Link from "next/link";
import WalletBar from "@/components/WalletBar";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 text-sm sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-base font-semibold tracking-wide text-white">
            Monad Auction House
          </Link>
          <nav className="hidden gap-4 text-slate-300 sm:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/mypage" className="transition hover:text-white">
              My Page
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auction/1" className="hidden rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wide text-white transition hover:border-white/60 sm:block">
            List Auction
          </Link>
          <WalletBar />
        </div>
      </div>
    </header>
  );
}


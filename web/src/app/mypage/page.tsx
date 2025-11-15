"use client";

import Link from "next/link";
import { useState } from "react";

const MY_WALLET = "0x0000...0000";

export default function MyPage() {
  const [tab, setTab] = useState<"selling" | "bidding">("selling");

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="space-y-4">
        <Link
          href="/"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to Home
        </Link>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">
            My Page
          </p>
          <h1 className="text-4xl font-semibold text-white">
            My auction activity
          </h1>
          <p className="text-sm text-slate-400">Address {MY_WALLET}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Auctions I'm selling" value={0} />
          <StatCard label="Leading bids" value={0} />
          <StatCard label="Pending settlements" value={0} />
        </div>
      </header>

      <div className="flex gap-3">
        <button
          onClick={() => setTab("selling")}
          className={`rounded-full px-5 py-2 text-sm font-medium ${
            tab === "selling"
              ? "bg-emerald-400 text-slate-900"
              : "bg-slate-800 text-slate-200"
          }`}
        >
          Auctions I created
        </button>
        <button
          onClick={() => setTab("bidding")}
          className={`rounded-full px-5 py-2 text-sm font-medium ${
            tab === "bidding"
              ? "bg-emerald-400 text-slate-900"
              : "bg-slate-800 text-slate-200"
          }`}
        >
          Auctions I bid on
        </button>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
        {tab === "selling"
          ? "You have not created any auctions yet. Use the List Auction button from the header to start one."
          : "You have not placed any bids yet. Once a live auction opens, your activity will show here."}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

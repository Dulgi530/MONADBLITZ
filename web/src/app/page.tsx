"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Countdown from "@/components/Countdown";

type SortOption = "endingSoon" | "highValue";

type AuctionRecord = {
  id: string;
  tokenId: string;
  assetContractAddress: string;
  title: string;
  description: string;
  image?: string;
  collectionName: string;
  status: string;
  isLive: boolean;
  startTime: string;
  endTime: string;
  minimumBid: {
    displayValue: string;
    symbol: string;
  };
  buyoutBid?: {
    displayValue: string;
    symbol: string;
  };
};

export default function Home() {
  const [collectionFilter, setCollectionFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("endingSoon");
  const [auctions, setAuctions] = useState<AuctionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch("/api/auctions", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("Failed to load auctions");
        }
        const data = await response.json();
        setAuctions(data.auctions ?? []);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError((err as Error).message ?? "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, []);

  const collections = useMemo(() => {
    const unique = new Set(
      auctions.map((auction) => auction.collectionName ?? "Unknown Collection")
    );
    return ["all", ...Array.from(unique)];
  }, [auctions]);

  const filteredAuctions = useMemo(() => {
    let list = [...auctions];
    if (collectionFilter !== "all") {
      list = list.filter(
        (auction) => auction.collectionName === collectionFilter
      );
    }

    list.sort((a, b) => {
      if (sort === "endingSoon") {
        return new Date(a.endTime).getTime() - new Date(b.endTime).getTime();
      }
      const priceA = parseFloat(a.minimumBid.displayValue ?? "0");
      const priceB = parseFloat(b.minimumBid.displayValue ?? "0");
      return priceB - priceA;
    });

    return list;
  }, [auctions, collectionFilter, sort]);

  const liveCount = auctions.filter((auction) => auction.isLive).length;
  const upcomingCount = auctions.filter(
    (auction) => !auction.isLive && auction.status === "created"
  ).length;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-12 pb-12">
      <header className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-2xl shadow-emerald-500/20">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
          Monad Auction House
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white">
          Real-time on-chain auctions optimized for sub-minute rounds
        </h1>
        <p className="text-lg text-slate-300">
          A Real-Time NFT Auction Platform built natively on Monad.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/mypage"
            className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-900 transition hover:bg-emerald-300"
          >
            Go to My Page
          </Link>
          <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white">
            List Auction
          </button>
        </div>
        <dl className="grid grid-cols-2 gap-6 pt-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-slate-400">Live auctions</dt>
            <dd className="text-2xl font-semibold text-white">{liveCount}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Scheduled auctions</dt>
            <dd className="text-2xl font-semibold text-white">
              {upcomingCount}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Avg. soft-close window</dt>
            <dd className="text-2xl font-semibold text-white">15m</dd>
          </div>
          <div>
            <dt className="text-slate-400">Peak concurrent bids</dt>
            <dd className="text-2xl font-semibold text-white">120+</dd>
          </div>
        </dl>
      </header>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-sm text-slate-400">Collection</label>
          <div className="flex flex-wrap gap-2">
            {collections.map((collection) => (
              <button
                key={collection}
                onClick={() => setCollectionFilter(collection)}
                className={`rounded-full px-4 py-2 text-sm capitalize transition ${
                  collectionFilter === collection
                    ? "bg-emerald-400 text-slate-900"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {collection === "all" ? "All" : collection}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="text-sm text-slate-400">Sort</label>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm"
          >
            <option value="endingSoon">Ending soon</option>
            <option value="highValue">High value</option>
          </select>
        </div>
      </section>

      {loading ? (
        <section className="rounded-3xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
          Fetching live auctions from Monad…
        </section>
      ) : error ? (
        <section className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-10 text-center text-rose-100">
          {error}
        </section>
      ) : filteredAuctions.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
          No auctions match the selected filters.
        </section>
      ) : (
        <section className="grid gap-6 md:grid-cols-2">
          {filteredAuctions.map((auction) => (
            <div
              key={auction.id}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 transition hover:border-emerald-400/70"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-slate-400">
                  {auction.collectionName}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs uppercase ${
                    auction.isLive
                      ? "bg-emerald-400/20 text-emerald-300"
                      : auction.status === "created"
                      ? "bg-slate-700 text-slate-200"
                      : "bg-rose-500/20 text-rose-200"
                  }`}
                >
                  {auction.isLive
                    ? "Live"
                    : auction.status === "created"
                    ? "Scheduled"
                    : "Closed"}
                </span>
              </div>
              <div className="mt-4 flex gap-4">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-slate-700 bg-slate-800">
                  {auction.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={auction.image}
                      alt={auction.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                      No preview
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {auction.title}
                    </h3>
                    <p className="text-sm text-slate-400">#{auction.tokenId}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <p className="text-slate-400">Min bid</p>
                      <p className="text-2xl font-semibold text-white">
                        {auction.minimumBid.displayValue}{" "}
                        {auction.minimumBid.symbol}
                      </p>
                    </div>
                    <Countdown target={auction.endTime} label="Ends in" />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <p>
                      Buyout:{" "}
                      {auction.buyoutBid
                        ? `${auction.buyoutBid.displayValue} ${auction.buyoutBid.symbol}`
                        : "—"}
                    </p>
                    <Link
                      href={`/auction/${auction.id}`}
                      className="text-emerald-300 hover:text-emerald-200"
                    >
                      View details →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h4 className="text-sm uppercase tracking-[0.2em] text-slate-400">
            Soft-close
          </h4>
          <p className="mt-3 text-lg text-white">
            Auto-extend 30 seconds if a bid lands inside the last 10 seconds
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Fast Monad finality keeps last-second extensions feeling instant.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h4 className="text-sm uppercase tracking-[0.2em] text-slate-400">
            Concurrent Bidding
          </h4>
          <p className="mt-3 text-lg text-white">
            Zero state contention with parallel execution
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Parallel execution removes state contention, so top bids update
            without block queues.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h4 className="text-sm uppercase tracking-[0.2em] text-slate-400">
            10s~1m rounds
          </h4>
          <p className="mt-3 text-lg text-white">Ultra-short round presets</p>
          <p className="mt-2 text-sm text-slate-400">
            Preset round lengths leverage Monad throughput for instant turnover.
          </p>
        </article>
      </section>
    </div>
  );
}

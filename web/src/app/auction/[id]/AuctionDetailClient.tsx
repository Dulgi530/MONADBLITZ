"use client";

import Countdown from "@/components/Countdown";
import type { AuctionDetail } from "@/lib/auctions";
import Link from "next/link";

type Props = {
  auction: AuctionDetail;
};

const formatPrice = (price?: { displayValue: string; symbol: string }) => {
  if (!price) return "—";
  return `${price.displayValue} ${price.symbol}`;
};

export default function AuctionDetailClient({ auction }: Props) {
  return (
    <div className="space-y-8 rounded-3xl border border-white/10 bg-slate-900/60 p-10 text-white">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex-1 space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">
            Auction #{auction.id}
          </p>
          <h1 className="text-3xl font-semibold">{auction.title}</h1>
          <p className="text-sm text-slate-300">
            {auction.description || "No description provided."}
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="rounded-full border border-white/10 px-3 py-1">
              Collection: {auction.collectionName}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Token #{auction.tokenId}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Quantity: {auction.quantity}
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative w-full overflow-hidden rounded-3xl border border-slate-700 bg-slate-800 pb-[75%]">
            {auction.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={auction.image}
                alt={auction.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-500">
                No preview available
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Pricing
          </h2>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Minimum bid</span>
              <span className="text-xl font-semibold">
                {formatPrice(auction.minimumBid)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Buyout</span>
              <span className="text-xl font-semibold">
                {formatPrice(auction.buyoutBid)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Currency</span>
              <span className="font-mono text-sm text-slate-300">
                {auction.currencyContractAddress}
              </span>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Timeline
          </h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <span>Start</span>
              <span>{new Date(auction.startTime).toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>End</span>
              <span>{new Date(auction.endTime).toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Soft-close buffer</span>
              <span>{auction.timeBufferInSeconds}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Bid buffer</span>
              <span>{(auction.bidBufferBps / 100).toFixed(2)}%</span>
            </div>
          </div>
          <div className="mt-6">
            <Countdown target={auction.endTime} label="Time remaining" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
        <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Winning bid
        </h2>
        {auction.winningBid ? (
          <div className="mt-4 text-sm text-slate-300">
            <p>
              Bidder{" "}
              <span className="font-mono text-white">
                {auction.winningBid.bidderAddress}
              </span>{" "}
              is leading with{" "}
              <span className="font-semibold text-white">
                {formatPrice(auction.winningBid.amount)}
              </span>
            </p>
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-400">
            No bids yet. Be the first to make an offer.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-6 text-center">
        <p className="text-sm text-emerald-200">
          Bidding actions will be available once transaction hooks are wired up.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          <Link
            href={`/auction/${auction.id}`}
            className="rounded-full border border-emerald-400/40 px-5 py-2 text-emerald-100 transition hover:border-emerald-300 hover:text-emerald-50"
          >
            Refresh status
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/10 px-5 py-2 text-white transition hover:border-white/40"
          >
            Back to auctions
          </Link>
        </div>
      </div>
    </div>
  );
}

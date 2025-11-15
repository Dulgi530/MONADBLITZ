import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchAuctionById } from "@/lib/auctions";
import AuctionDetailClient from "./AuctionDetailClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AuctionDetailPage({ params }: PageProps) {
  const { id } = await params;
  const auction = await fetchAuctionById(id);

  if (!auction) {
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
      <Link
        href="/"
        className="text-sm text-slate-400 transition hover:text-white"
      >
        ← Back to Home
      </Link>
      <AuctionDetailClient auction={auction} />
    </div>
  );
}

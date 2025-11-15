import { fetchAuctions } from "@/lib/auctions";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auctions = await fetchAuctions();
    return Response.json({ auctions });
  } catch (error) {
    console.error("Failed to load auctions:", error);
    return Response.json(
      { error: "Unable to load auctions" },
      { status: 500 }
    );
  }
}



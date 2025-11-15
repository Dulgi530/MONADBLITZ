import { fetchAuctionById } from "@/lib/auctions";

type RouteContext = {
  params: {
    id: string;
  };
};

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: RouteContext) {
  const { id } = context.params;

  try {
    const auction = await fetchAuctionById(id);
    if (!auction) {
      return Response.json({ error: "Auction not found" }, { status: 404 });
    }
    return Response.json({ auction });
  } catch (error) {
    console.error(`Failed to load auction ${id}:`, error);
    return Response.json(
      { error: "Unable to load auction" },
      { status: 500 }
    );
  }
}



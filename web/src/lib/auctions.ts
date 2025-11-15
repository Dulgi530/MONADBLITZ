import type { CurrencyValue, EnglishAuction } from "@thirdweb-dev/sdk";
import { getMarketplaceContract } from "@/lib/contracts";

export type AuctionPrice = {
  displayValue: string;
  symbol: string;
  value: string;
};

export type AuctionSummary = {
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
  minimumBid: AuctionPrice;
  buyoutBid?: AuctionPrice;
  currencyContractAddress: string;
};

export type AuctionDetail = AuctionSummary & {
  bidBufferBps: number;
  timeBufferInSeconds: number;
  quantity: string;
  creatorAddress: string;
  winningBid?: {
    bidderAddress: string;
    amount: AuctionPrice;
  } | null;
};

const toISO = (seconds: number) => new Date(seconds * 1000).toISOString();

const now = Date.now();
const oneHourMs = 60 * 60 * 1000;

const MOCK_AUCTIONS: AuctionDetail[] = [
  {
    id: "placeholder-1",
    tokenId: "101",
    assetContractAddress: "0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae",
    title: "Monad Genesis Relic",
    description:
      "Ultra-rare Genesis Relic minted for stress-testing Monad's parallel auction flow.",
    image:
      "https://gray-famous-lemming-869.mypinata.cloud/ipfs/Qmaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    collectionName: "Monad Relics",
    status: "created",
    isLive: true,
    startTime: new Date(now - 10 * 60 * 1000).toISOString(),
    endTime: new Date(now + oneHourMs).toISOString(),
    minimumBid: {
      displayValue: "0.12",
      symbol: "MON",
      value: "0.12",
    },
    buyoutBid: {
      displayValue: "1.00",
      symbol: "MON",
      value: "1.00",
    },
    currencyContractAddress: "0x0000000000000000000000000000000000000000",
    bidBufferBps: 500,
    timeBufferInSeconds: 30,
    quantity: "1",
    creatorAddress: "0x0000000000000000000000000000000000000001",
    winningBid: null,
  },
  {
    id: "placeholder-2",
    tokenId: "77",
    assetContractAddress: "0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae",
    title: "Parallel Racer Ticket",
    description:
      "VIP ticket NFT to the Monad Parallel Racer championship. Soft-close enabled.",
    image:
      "https://gray-famous-lemming-869.mypinata.cloud/ipfs/Qmbxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    collectionName: "Monad Tickets",
    status: "created",
    isLive: false,
    startTime: new Date(now + 30 * 60 * 1000).toISOString(),
    endTime: new Date(now + 2 * oneHourMs).toISOString(),
    minimumBid: {
      displayValue: "0.05",
      symbol: "MON",
      value: "0.05",
    },
    buyoutBid: undefined,
    currencyContractAddress: "0x0000000000000000000000000000000000000000",
    bidBufferBps: 300,
    timeBufferInSeconds: 45,
    quantity: "1",
    creatorAddress: "0x0000000000000000000000000000000000000002",
    winningBid: null,
  },
];

const mockSummary = (auction: AuctionDetail): AuctionSummary => ({
  id: auction.id,
  tokenId: auction.tokenId,
  assetContractAddress: auction.assetContractAddress,
  title: auction.title,
  description: auction.description,
  image: auction.image,
  collectionName: auction.collectionName,
  status: auction.status,
  isLive: auction.isLive,
  startTime: auction.startTime,
  endTime: auction.endTime,
  minimumBid: auction.minimumBid,
  buyoutBid: auction.buyoutBid,
  currencyContractAddress: auction.currencyContractAddress,
});

const getMockAuctionById = (id: string): AuctionDetail | null => {
  return MOCK_AUCTIONS.find((auction) => auction.id === id) ?? null;
};

const mapPrice = (input?: CurrencyValue | null): AuctionPrice => {
  if (!input) {
    return {
      displayValue: "0",
      symbol: "MON",
      value: "0",
    };
  }
  return {
    displayValue: input.displayValue ?? input.value ?? "0",
    symbol: input.symbol ?? "MON",
    value: input.value ?? input.displayValue ?? "0",
  };
};

const normalizeStatus = (status: string | undefined) => {
  if (!status) return "unknown";
  return status.toLowerCase();
};

const computeIsLive = (startIso: string, endIso: string, status: string) => {
  const now = Date.now();
  return (
    status === "created" &&
    now >= new Date(startIso).getTime() &&
    now <= new Date(endIso).getTime()
  );
};

const mapAuction = (auction: EnglishAuction): AuctionSummary => {
  const startTime = toISO(auction.startTimeInSeconds ?? 0);
  const endTime = toISO(auction.endTimeInSeconds ?? 0);
  const status = normalizeStatus(auction.status);
  const title =
    auction.asset?.name ||
    `Token #${auction.tokenId ?? "-"} on ${auction.assetContractAddress ?? ""}`;

  return {
    id: auction.id,
    tokenId: auction.tokenId ?? "0",
    assetContractAddress: auction.assetContractAddress ?? "",
    title,
    description: auction.asset?.description ?? "",
    image: auction.asset?.image ?? undefined,
    collectionName:
      auction.asset?.collection ??
      auction.assetContractAddress ??
      "Unknown Collection",
    status,
    isLive: computeIsLive(startTime, endTime, status),
    startTime,
    endTime,
    minimumBid: mapPrice(auction.minimumBidCurrencyValue),
    buyoutBid: auction.buyoutCurrencyValue
      ? mapPrice(auction.buyoutCurrencyValue)
      : undefined,
    currencyContractAddress: auction.currencyContractAddress ?? "",
  };
};

export async function fetchAuctions(): Promise<AuctionSummary[]> {
  try {
    const contract = await getMarketplaceContract();
    const auctions = await contract.englishAuctions.getAll();
    return auctions.map(mapAuction);
  } catch (error) {
    console.error("Failed to fetch auctions:", error);
    return MOCK_AUCTIONS.map(mockSummary);
  }
}

export async function fetchAuctionById(
  id: string
): Promise<AuctionDetail | null> {
  const mock = getMockAuctionById(id);
  if (mock) {
    return mock;
  }

  try {
    const contract = await getMarketplaceContract();
    const auction = await contract.englishAuctions.getAuction(id);
    const summary = mapAuction(auction);

    let winningBid: AuctionDetail["winningBid"] = null;
    try {
      const bid = await contract.englishAuctions.getWinningBid(id);
      if (bid) {
        winningBid = {
          bidderAddress: bid.bidderAddress,
          amount: mapPrice(bid.currencyValue),
        };
      }
    } catch (bidError) {
      console.warn(`Failed to fetch winning bid for auction ${id}:`, bidError);
    }

    return {
      ...summary,
      bidBufferBps: auction.bidBufferBps ?? 0,
      timeBufferInSeconds: auction.timeBufferInSeconds ?? 0,
      quantity: auction.quantity ?? "1",
      creatorAddress: auction.creatorAddress ?? "",
      winningBid,
    };
  } catch (error) {
    const err = error as { code?: string };
    if (err?.code === "INVALID_ARGUMENT" || err?.code === "CALL_EXCEPTION") {
      console.warn(
        `Auction ${id} is not available on-chain yet or reverted. Falling back to mock.`,
        err?.code
      );
      return mock ?? MOCK_AUCTIONS[0] ?? null;
    }
    console.error(`Failed to fetch auction ${id}:`, error);
    return mock ?? MOCK_AUCTIONS[0] ?? null;
  }
}

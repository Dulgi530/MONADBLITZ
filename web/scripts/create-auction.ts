import path from "path";
import { config as loadEnv } from "dotenv";
import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import { monadTestnet } from "../src/lib/chains";

loadEnv({
  path: path.resolve(process.cwd(), ".env.local"),
});

async function main() {
  const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;
  const privateKey = process.env.THIRDWEB_ADMIN_PRIVATE_KEY;
  const marketplaceAddress =
    process.env.NEXT_PUBLIC_THIRDWEB_MARKETPLACE_ADDRESS ||
    "0x4F9916ab7aB1d14121A9297669DFb9749b3E9c3e";

  const nftContractAddress =
    process.env.NEXT_PUBLIC_THIRDWEB_NFT_DROP_ADDRESS ||
    "0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae";

  if (!clientId) {
    throw new Error("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is not configured.");
  }

  if (!privateKey) {
    throw new Error("THIRDWEB_ADMIN_PRIVATE_KEY is not configured.");
  }

  const sdk = ThirdwebSDK.fromPrivateKey(privateKey, monadTestnet, {
    clientId,
  });

  const marketplace = await sdk.getContract(
    marketplaceAddress,
    "marketplace-v3"
  );

  const tokenId = process.env.AUCTION_TOKEN_ID || "0";
  const minimumBid = process.env.AUCTION_MIN_BID || "0.1";
  const buyoutBid = process.env.AUCTION_BUYOUT || "1";
  const durationMinutes = Number(process.env.AUCTION_DURATION_MINUTES || "60");

  const now = new Date();
  const end = new Date(now.getTime() + durationMinutes * 60 * 1000);

  console.log("Creating auction with parameters:");
  console.log({
    tokenId,
    minimumBid,
    buyoutBid,
    durationMinutes,
    assetContractAddress: nftContractAddress,
    marketplaceAddress,
  });

  const tx = await marketplace.englishAuctions.createAuction({
    assetContractAddress: nftContractAddress,
    tokenId,
    quantity: 1,
    minimumBidAmount: minimumBid,
    buyoutBidAmount: buyoutBid,
    currencyContractAddress: "0x0000000000000000000000000000000000000000",
    startTimestamp: now,
    endTimestamp: end,
  });

  console.log("Auction created!");
  console.log(`Transaction hash: ${tx.receipt.transactionHash}`);
  console.log(`Auction ID: ${tx.id}`);
}

main().catch((err) => {
  console.error("Failed to create auction:", err);
  process.exit(1);
});

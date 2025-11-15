import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import { monadTestnet } from "@/lib/chains";

const MARKETPLACE_ADDRESS =
  process.env.NEXT_PUBLIC_THIRDWEB_MARKETPLACE_ADDRESS ||
  "0x4F9916ab7aB1d14121A9297669DFb9749b3E9c3e";

const NFT_DROP_ADDRESS =
  process.env.NEXT_PUBLIC_THIRDWEB_NFT_DROP_ADDRESS ||
  "0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae";

let sdkSingleton: ThirdwebSDK | null = null;

function getThirdwebSdk() {
  if (sdkSingleton) {
    return sdkSingleton;
  }

  const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;
  if (!clientId) {
    throw new Error("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is not configured.");
  }

  sdkSingleton = new ThirdwebSDK(monadTestnet, {
    clientId,
  });

  return sdkSingleton;
}

export async function getMarketplaceContract() {
  const sdk = getThirdwebSdk();
  return sdk.getContract(MARKETPLACE_ADDRESS);
}

export async function getNftDropContract() {
  const sdk = getThirdwebSdk();
  return sdk.getContract(NFT_DROP_ADDRESS);
}

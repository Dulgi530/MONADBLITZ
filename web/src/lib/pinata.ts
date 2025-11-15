const PINATA_ENDPOINT = "https://api.pinata.cloud/pinning";
const PINATA_JWT = process.env.PINATA_JWT;

export type PinataUploadResponse = {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
};

export async function uploadMetadataToPinata(payload: Record<string, unknown>) {
  if (!PINATA_JWT) {
    throw new Error("PINATA_JWT env variable is not configured.");
  }

  const response = await fetch(`${PINATA_ENDPOINT}/pinJSONToIPFS`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${PINATA_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      pinataContent: payload,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Failed to upload to Pinata: ${message}`);
  }

  const data = (await response.json()) as PinataUploadResponse;
  return data;
}

export const pinataGateway = process.env.NEXT_PUBLIC_PINATA_GATEWAY ?? "https://gateway.pinata.cloud/ipfs/";


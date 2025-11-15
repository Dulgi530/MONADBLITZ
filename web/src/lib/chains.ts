import type { Chain } from "@thirdweb-dev/chains";

export const monadTestnet: Chain = {
  name: "Monad Testnet",
  chain: "Monad",
  rpc: ["https://testnet-rpc.monad.xyz"],
  nativeCurrency: {
    name: "Monad",
    symbol: "MON",
    decimals: 18,
  },
  shortName: "monad-test",
  chainId: 10143,
  networkId: 10143,
  testnet: true,
  slug: "monad-testnet",
  infoURL: "https://monad.xyz",
  explorers: [
    {
      name: "Monad Explorer",
      url: "https://testnet.monadexplorer.com",
      standard: "EIP3091",
    },
    {
      name: "SocialScan",
      url: "https://monad-testnet.socialscan.io",
      standard: "EIP3091",
    },
  ],
};


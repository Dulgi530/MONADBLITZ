import {
  coinbaseWallet,
  metamaskWallet,
  walletConnect,
} from "@thirdweb-dev/react";

type WalletConfigReturn =
  | ReturnType<typeof metamaskWallet>
  | ReturnType<typeof coinbaseWallet>
  | ReturnType<typeof walletConnect>;

export const buildWalletList = (): WalletConfigReturn[] => {
  const wallets: WalletConfigReturn[] = [metamaskWallet(), coinbaseWallet()];
  const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

  if (projectId) {
    wallets.splice(1, 0, walletConnect({ projectId }));
  }

  return wallets;
};

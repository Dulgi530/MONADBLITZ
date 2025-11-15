"use client";

import { useMemo } from "react";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";
import { buildWalletList } from "@/lib/wallets";

const shortenAddress = (address?: string) => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export default function WalletBar() {
  const address = useAddress();
  const wallets = useMemo(() => buildWalletList(), []);

  return (
    <div className="flex items-center gap-3">
      {address && (
        <span className="hidden text-xs font-medium tracking-wide text-emerald-300 sm:block">
          {shortenAddress(address)}
        </span>
      )}
      <ConnectWallet
        theme="dark"
        btnTitle={address ? "Wallet connected" : "Connect wallet"}
        modalSize="wide"
        modalTitle="Connect wallet"
        wallets={wallets}
        auth={{
          loginOptional: true,
        }}
      />
    </div>
  );
}

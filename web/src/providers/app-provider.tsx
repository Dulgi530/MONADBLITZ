"use client";

import { PropsWithChildren, useMemo } from "react";
import { ThirdwebProvider } from "@thirdweb-dev/react";
import { monadTestnet } from "@/lib/chains";
import SiteHeader from "@/components/SiteHeader";
import { buildWalletList } from "@/lib/wallets";

export default function AppProvider({ children }: PropsWithChildren) {
  const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;

  const activeChain = useMemo(() => monadTestnet, []);

  if (!clientId) {
    console.warn("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is not configured.");
  }

  const supportedWallets = useMemo(() => buildWalletList(), []);

  return (
    <ThirdwebProvider
      clientId={clientId}
      activeChain={activeChain}
      supportedWallets={supportedWallets}
    >
      <div className="min-h-screen bg-slate-950 text-white">
        <SiteHeader />
        <main className="px-4 pb-12 pt-8 sm:px-6">{children}</main>
      </div>
    </ThirdwebProvider>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { createThirdwebClient } from "thirdweb";
import { ConnectButton, useActiveWallet } from "thirdweb/react";
import { Wallet } from "thirdweb/wallets";
import { wrapFetchWithPayment } from "thirdweb/x402";
import { baseSepolia } from "thirdweb/chains";

const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!,
});

async function accessPremiumContent(wallet: Wallet) {
  const wrappedFetch = wrapFetchWithPayment(fetch, client, wallet);

  // Make a request that may require payment
  const response = await wrappedFetch("http://localhost:3000/api");
  const data = await response.json();

  console.log(data);
  return data;
}

export default function Home() {
  const wallet = useActiveWallet();

  if (!wallet) {
    return <ConnectButton client={client} chain={baseSepolia} />;
  }

  return (
    <div>
      <Button
        onClick={() => {
          accessPremiumContent(wallet);
        }}
      >
        Pay to access premium content
      </Button>
    </div>
  );
}

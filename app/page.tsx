"use client";

import { Button } from "@/components/ui/button";
import { createThirdwebClient } from "thirdweb";
import { ConnectButton, useActiveWallet } from "thirdweb/react";
import { Wallet } from "thirdweb/wallets";
import { wrapFetchWithPayment } from "thirdweb/x402";
import { baseSepolia } from "thirdweb/chains";
import { Wallet as WalletIcon, Sparkles } from "lucide-react";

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              x402 Payments
            </h1>
            <p className="text-gray-600">
              Pay with crypto to access premium content
            </p>
          </div>

          {/* Button Section */}
          <div className="flex flex-col items-center gap-4">
            {!wallet ? (
              <div className="w-full flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <WalletIcon className="w-4 h-4" />
                  <span>Connect your wallet to continue</span>
                </div>
                <div className="w-full flex justify-center">
                  <ConnectButton client={client} chain={baseSepolia} />
                </div>
              </div>
            ) : (
              <div className="w-full space-y-4">
                <div className="flex items-center justify-center gap-2 text-sm text-green-600 bg-green-50 py-2 px-4 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Wallet Connected</span>
                </div>
                <Button
                  onClick={() => {
                    accessPremiumContent(wallet);
                  }}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Pay to Access Premium Content
                </Button>
                <p className="text-center text-sm text-gray-500">
                  Cost: 0.1 USDC on Base Sepolia
                </p>
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-center text-gray-500">
              Powered by x402 Protocol
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

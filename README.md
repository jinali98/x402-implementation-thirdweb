# X402 Thirdweb Implementation

A Next.js application demonstrating the **HTTP 402 Payment Required** protocol using Thirdweb's x402 SDK.

## What is x402?

x402 is an open-source protocol that activates the dormant HTTP 402 Payment Required status code into a fully-featured, on-chain payment layer for APIs, websites, and autonomous agents. It seamlessly integrates blockchain payments directly into HTTP requests.

Learn more at [official Thirdweb x402 documentation](https://portal.thirdweb.com/payments/x402).

## Overview

This application implements a decentralized payment system where users pay with USDC on Base Sepolia testnet to access premium content. The payment flow is handled automatically through Thirdweb's x402 protocol, which extends HTTP with native payment capabilities.

### Key Features

- 🔐 **Wallet-based Authentication** - Connect using any Web3 wallet through Thirdweb
- 💰 **Micropayments** - Pay 0.1 USDC to access premium API content
- ⚡ **Automatic Payment Settlement** - Payments are verified and settled on-chain
- 🔄 **Seamless UX** - Payment flow integrated directly into HTTP requests
- 🌐 **Base Sepolia Testnet** - Safe testing environment on Layer 2

## Prerequisites

- Node.js 20+
- pnpm (or npm/yarn)
- Thirdweb account with API keys
- Base Sepolia testnet USDC for testing
- MetaMask or compatible Web3 wallet

## Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Thirdweb Client ID (public)
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your_client_id_here

# Thirdweb Secret Key (server-side only)
THIRDWEB_CLIENT_SECRET_KEY=your_secret_key_here

# Server wallet address that receives payments
THIRDWEB_SERVER_WALLET=0x_your_wallet_address_here
```

### Getting Started with Thirdweb

1. Go to [Thirdweb Dashboard](https://thirdweb.com/dashboard)
2. Create a new project
3. Copy your **Client ID** and **Secret Key**
4. Create or import a wallet for receiving payments
5. Save the wallet address as `THIRDWEB_SERVER_WALLET`

## Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Connect Wallet**: Click the connect button and choose your Web3 wallet
2. **Switch to Base Sepolia**: Ensure your wallet is on Base Sepolia testnet
3. **Get Test USDC**: Use a faucet to get Base Sepolia USDC
4. **Make Payment**: Click "Pay to access premium content" button
5. **Approve Transaction**: Approve the USDC payment in your wallet
6. **Access Content**: Once payment is verified, receive the premium content

## How It Works

### Architecture

The x402 protocol works through a simple client-server flow:

```
Client Request → 402 Payment Required → Payment Flow → Retry Request → Success
```

### Client Side (`app/page.tsx`)

The client wraps the native `fetch` function with `wrapFetchWithPayment`, which automatically:

- Detects `402 Payment Required` responses
- Initiates payment flows with the connected wallet
- Retries requests after successful payment settlement

```typescript
import { wrapFetchWithPayment } from "thirdweb/x402";

const wrappedFetch = wrapFetchWithPayment(fetch, client, wallet);
const response = await wrappedFetch("http://localhost:3000/api");
```

### Server Side (`app/api/route.ts`)

The API endpoint uses `settlePayment` to:

1. Check for payment data in the `x-payment` header
2. Verify payment authenticity and amount
3. Settle payment on-chain using the facilitator
4. Return premium content (200) or payment request (402)

**Payment Configuration:**

- **Price**: 0.1 USDC (100,000 units with 6 decimals)
- **Network**: Base Sepolia
- **Token**: USDC Contract `0x036CbD53842c5426634e7929541eC2318f3dCF7e`
- **Recipient**: Your server wallet address
- **Timeout**: 300 seconds

### The Facilitator

The facilitator is a critical component that handles:

- Payment verification
- On-chain settlement
- Transaction security
- Payment state management

```typescript
const thirdwebFacilitator = facilitator({
  client,
  serverWalletAddress: process.env.THIRDWEB_SERVER_WALLET!,
});
```

## Testing the Payment Flow

1. **Setup**: Ensure you have Base Sepolia ETH for gas and USDC for payment
2. **Connect**: Connect your wallet to the application
3. **Pay**: Click the payment button and approve the transaction
4. **Verify**: Check console logs to see payment verification
5. **Success**: Receive the premium content response

### Getting Test Tokens

- **Base Sepolia ETH**: [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-sepolia-faucet)
- **USDC**: Bridge from other testnets or use Uniswap testnet

## Resources & Documentation

- **x402 Protocol**: [x402.org](https://x402.org)
- **Thirdweb x402 Docs**: [https://portal.thirdweb.com/payments/x402](https://portal.thirdweb.com/payments/x402)
- **Thirdweb SDK**: [https://portal.thirdweb.com/](https://portal.thirdweb.com/)
- **x402 Playground**: Try it live at [Thirdweb x402 Playground](https://portal.thirdweb.com/payments/x402)
- **Base Network**: [Base Documentation](https://docs.base.org/)

## Contributing

This is a learning project. Feel free to:

- Fork and experiment
- Suggest improvements
- Report issues

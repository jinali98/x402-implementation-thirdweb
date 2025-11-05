import { settlePayment, facilitator } from "thirdweb/x402";
import { createThirdwebClient } from "thirdweb";
import { baseSepolia } from "thirdweb/chains";

const client = createThirdwebClient({
  secretKey: process.env.THIRDWEB_CLIENT_SECRET_KEY!,
});

const thirdwebFacilitator = facilitator({
  client,
  serverWalletAddress: process.env.THIRDWEB_SERVER_WALLET!,
});

export async function GET(request: Request) {
  const paymentData = request.headers.get("x-payment");

  // Verify and process the payment
  const result = await settlePayment({
    resourceUrl: "http://localhost:3000/api",
    method: "GET",
    paymentData,
    payTo: process.env.THIRDWEB_SERVER_WALLET!,
    network: baseSepolia,
    price: {
      amount: "100000",
      asset: {
        // USDC contract address on baseSepolia
        address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
        decimals: 6,
      },
    },
    facilitator: thirdwebFacilitator,
    routeConfig: {
      description: "Access to premium API content",
      mimeType: "application/json",
      maxTimeoutSeconds: 300,
    },
  });

  if (result.status === 200) {
    console.log("Payment verified and settled successfully", {
      paymentData,
      result,
    });
    // Payment verified and settled successfully
    return Response.json({ data: "premium content" });
  } else {
    // Payment required
    console.log("Payment required", {
      paymentData,
      result,
    });
    return Response.json(result.responseBody, {
      status: result.status,
      headers: result.responseHeaders,
    });
  }
}

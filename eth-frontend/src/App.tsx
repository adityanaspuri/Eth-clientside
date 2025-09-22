import * as React from "react";
import {
  WagmiProvider,
  useAccount,
  useConnect,
  useDisconnect,
  useReadContract,
} from "wagmi";

import { config } from "./config";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import AllowUSDT from "./AllowUSDT";
import { SiEthereum } from "react-icons/si";

const client = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={client}>
        <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white p-6 relative overflow-hidden">
          
          {/* Background Glowing Blobs */}
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600 opacity-20 blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-pink-500 opacity-20 blur-3xl animate-pulse-slow"></div>

          {/* Hero Section */}
          <div className="flex flex-col items-center space-y-4 mb-12 z-10">
            <div className="p-6 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-[0_0_50px_rgba(236,72,153,0.8)] animate-pulse-slow">
              <SiEthereum className="text-7xl text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.5)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 drop-shadow-[0_0_25px_rgba(236,72,153,0.8)]">
              Ethereum Client Dashboard
            </h1>
            <p className="text-gray-400 text-center max-w-2xl">
              Manage your wallet, check balances, and interact with USDT smart
              contracts — all in one sleek dashboard.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl z-10">
            <ConnectWallet />
            <TotalBalance />
            <AllowUSDT />
          </div>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

// Connect / Disconnect Wallet
function ConnectWallet() {
  const { connect, connectors } = useConnect();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <Card className="bg-gray-900/20 backdrop-blur-lg border border-purple-500/50 rounded-3xl shadow-[0_0_30px_rgba(168,85,247,0.5)] transform transition-all hover:-translate-y-2 hover:scale-105 duration-300">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-400">
            ✅ Wallet Connected
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm break-words text-gray-300">
            Address: <span className="font-mono">{address}</span>
          </p>
          <Button
            onClick={() => disconnect()}
            className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-2xl font-semibold shadow-[0_0_15px_rgba(244,63,94,0.7)] hover:shadow-[0_0_25px_rgba(244,63,94,0.9)] transition-all hover:scale-105"
          >
            Disconnect
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-900/20 backdrop-blur-lg border border-blue-500/50 rounded-3xl shadow-[0_0_30px_rgba(59,130,246,0.5)] transform transition-all hover:-translate-y-2 hover:scale-105 duration-300">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-blue-400">
          🔌 Connect Wallet
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col space-y-3">
        {connectors.map((connector) => (
          <Button
            key={connector.uid}
            onClick={() => connect({ connector })}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-white rounded-2xl font-semibold shadow-[0_0_15px_rgba(139,92,246,0.7)] hover:shadow-[0_0_25px_rgba(139,92,246,0.9)] transition-all hover:scale-105"
          >
            Connect with {connector.name}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

// USDT Total Supply Component
export function TotalBalance() {
  const { data, isLoading, error } = useReadContract({
    address: "0xdac17f958d2ee523a2206206994597c13d831ec7",
    abi: [
      {
        constant: true,
        inputs: [],
        name: "totalSupply",
        outputs: [{ name: "", type: "uint256" }],
        payable: false,
        stateMutability: "view",
        type: "function",
      },
    ],
    functionName: "totalSupply",
  });

  return (
    <Card className="bg-gray-900/20 backdrop-blur-lg border border-green-500/50 rounded-3xl shadow-[0_0_30px_rgba(34,197,94,0.5)] transform transition-all hover:-translate-y-2 hover:scale-105 duration-300">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-green-400">
          💰 USDT Total Supply
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-gray-400 animate-pulse">⏳ Loading...</p>
        ) : error ? (
          <p className="text-red-500 font-semibold">❌ Error fetching data</p>
        ) : (
          <p className="text-xl font-mono text-white">
            {Number(data) / 1e6} USDT
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export default App;

import * as React from "react";
import { useWriteContract } from "wagmi";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

export function AllowUSDT() {
  const { data: hash, writeContract, isPending } = useWriteContract();
  const [amount, setAmount] = React.useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!amount) return;

    // Convert entered amount to USDT decimals (6 decimals)
    const parsedAmount = BigInt(Number(amount) * 1e6);

    writeContract({
      address: "0xdac17f958d2ee523a2206206994597c13d831ec7", // USDT contract
      abi: [
        {
          constant: false,
          inputs: [
            { name: "_spender", type: "address" },
            { name: "_value", type: "uint256" },
          ],
          name: "approve",
          outputs: [{ name: "", type: "bool" }],
          payable: false,
          stateMutability: "nonpayable",
          type: "function",
        },
      ],
      functionName: "approve",
      args: [
        "0x2966473D85A76A190697B5b9b66b769436EFE8e5", // spender
        parsedAmount, // user-provided amount with decimals
      ],
    });
  }

  return (
    <Card className="bg-gray-900/20 backdrop-blur-lg border border-pink-500/50 rounded-3xl shadow-[0_0_30px_rgba(236,72,153,0.5)] transform transition-all hover:-translate-y-2 hover:scale-105 duration-300">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-pink-400">
          💳 Allow USDT Spending
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="flex flex-col space-y-4">
          {/* Input */}
          <input
            type="number"
            placeholder="Enter USDT amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="px-4 py-2 rounded-xl bg-gray-900/60 border border-pink-500/50 
                       focus:outline-none focus:ring-2 focus:ring-pink-500 
                       text-white placeholder-gray-400 backdrop-blur-sm"
          />

          {/* Approve button */}
          <Button
            type="submit"
            disabled={isPending}
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
                       hover:opacity-90 text-white rounded-2xl font-semibold shadow-[0_0_15px_rgba(236,72,153,0.7)]
                       hover:shadow-[0_0_25px_rgba(236,72,153,0.9)] transition-all hover:scale-105"
          >
            {isPending ? "⏳ Approving..." : "✅ Approve"}
          </Button>

          {/* Transaction hash */}
          {hash && (
            <div className="text-xs text-gray-400 break-words mt-2 animate-pulse">
              Transaction Hash:{" "}
              <span className="text-pink-400 font-mono">{hash}</span>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

export default AllowUSDT;

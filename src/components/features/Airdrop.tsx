import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { Button } from "../ui/button";
import { Input } from "../ui/input";

function Airdrop() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();

  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  async function requestAirdrop() {
    if (!publicKey) {
      toast.warning("🔌 Please connect your wallet first!");
      return;
    }

    if (amount <= 0) {
      toast.error("❌ Enter a valid SOL amount greater than 0");
      return;
    }

    setLoading(true);
    try {
      await connection.requestAirdrop(
        publicKey,
        amount * LAMPORTS_PER_SOL
      );
      toast.success(`✅ Airdropped ${amount} SOL to ${publicKey.toBase58()}`);
      setAmount(0);
    } catch (error) {
      console.error("Airdrop failed:", error);
      toast.error("🚫 Airdrop failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Input
        className="bg-white text-black"
        placeholder="Enter SOL to airdrop"
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        disabled={loading}
      />

      <Button
        className="bg-blue-500 text-white hover:bg-blue-600 md:w-[200px] w-full mx-auto block"
        onClick={requestAirdrop}
        disabled={loading}
      >
        {loading ? "Requesting..." : "Airdrop"}
      </Button>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default Airdrop;

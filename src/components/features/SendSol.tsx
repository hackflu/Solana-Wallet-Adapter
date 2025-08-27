import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { useState } from "react";
import { toast } from "react-toastify";
function SendSol() {
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  async function sendToken() {
    if (!publicKey) {
      toast.error("❌ Please connect your wallet first");
      return;
    }

    if (!receiver) {
      toast.error("❌ Please enter a valid receiver address");
      return;
    }

    if (amount <= 0) {
      toast.error("❌ Enter a valid SOL amount greater than 0");
      return;
    }
    setLoading(true);

    try {
      let receivedWallet = new PublicKey(receiver.trim());
      const transactions = new Transaction();
      transactions.add(
        SystemProgram.transfer({
          fromPubkey: publicKey as PublicKey,
          toPubkey: receivedWallet,
          lamports: amount * LAMPORTS_PER_SOL,
        })
      );
      
      const signature = await sendTransaction(transactions, connection, {
        skipPreflight: false,
        preflightCommitment: "confirmed",
        maxRetries: 3,
      });
       await connection.confirmTransaction(signature, "confirmed");
      toast.success(`✅ Successfully sent ${amount} SOL to ${receiver}`);
      setReceiver("");
      setAmount(0);
    } catch (error) {
      toast.error(`❌ Failed to send SOL: ${error}`);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <Input
        className="bg-white text-black"
        placeholder="Enter the receiver Public key"
        type="text"
        value={receiver}
        onChange={(e) => setReceiver(e.target.value.trim())}
      />
      <Input
        className="bg-white text-black"
        placeholder="Enter the Sol"
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <Button
        className="bg-blue-500 text-white hover:bg-blue-600  mx-auto block md:w-[200px] w-full"
        onClick={sendToken}
        disabled={loading}
      >
        {loading ? "Sending..." : "Send SOL"}
      </Button>
    </>
  );
}

export default SendSol;

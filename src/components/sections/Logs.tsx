import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useState } from "react";
import { TransactionCard } from "../features/TranscationCard";
export function Logs({ activeTab }: { activeTab: string }) {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [transactionList, setTransactions] = useState<Array<{ [key: string]: any }>>([]);
  const [balance , setBalance] = useState<number | null>(null);
  useEffect(() => {
    if (!connection) {
      toast.error(
        "🚫 Connection to Solana network failed. Please check your RPC endpoint."
      );
      return;
    }
    if (!publicKey) {
      toast.warning("🔌 Please connect your wallet first!");
      return;
    }
    const fetchBalance = async ()=>{
        try{
            setBalance(await connection.getBalance(publicKey) / 1e9);
        }catch(error) {
            toast.error("🚫 Failed to fetch balance. Please check your connection or wallet.");
        }

    }
    const fetchLogs = async () => {
      try {
        const signature = await connection.getSignaturesForAddress(
          publicKey,
          { limit: 5 }
        );
        if (signature.length === 0) {
          toast.info("ℹ️ No transaction logs found for this wallet.");
          return;
        }
    
        const transactions = await Promise.all(
            signature.map(async (sign) => {
                const transaction = await connection.getTransaction(sign.signature,{
                    commitment: "confirmed",
                    maxSupportedTransactionVersion: 0,
                })
                return transaction
            })
        )

        const validTxs = transactions.filter((tx) => tx !== null);
        setTransactions(validTxs);
      } catch (error) {
        toast.error(
          "🚫 Failed to fetch transaction logs. Please try again later."
        );
      }
    }
    fetchLogs();
    fetchBalance();
  }, [connection, publicKey, activeTab === "logs"]);
  return (
    <>
      <div className="flex flex-row space-x-1 p-2 items-center justify-center mt-1 border-2 border-white rounded-sm ">
        <span className="text-sm">our Wallet balance : </span>
        <span className="text-sm font-bold">{balance}</span>
        <span>SOL</span>
      </div>
      <div className="flex flex-col space-y-4 mt-4">
        {transactionList.map((transaction, index) => <TransactionCard key={index} transaction={transaction} />) }
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import { ChangeRpc } from "./ChangeRpc";
import { useState } from "react";

function WalletButton({ children }: { children: React.ReactNode }) {
  const wallets = [new PhantomWalletAdapter()];
  const [endpoint, setEndpoint] = useState(import.meta.env.VITE_DEVNET_RPC_URL);
  console.log("Selected RPC:", endpoint);
  const handleRpcChange = (newEndpoint: string) => {
    setEndpoint(newEndpoint);
    console.log("Selected RPC:", newEndpoint);
  };

  
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className="flex justify-center items-center mt-2">
            <WalletMultiButton
              style={{
                backgroundColor: "#3B82F6",
                color: "white",
                padding: "8px 16px",
                fontSize: "14px",
                margin: "0 8px",
              }}
            />
            <WalletDisconnectButton
              style={{
                backgroundColor: "#3B82F6",
                color: "white",
                padding: "8px 16px",
                fontSize: "14px",
                margin: "0 8px",
              }}
            />
          </div>
          <div className="flex justify-center items-center space-x-2 mt-4">
            <ChangeRpc handleRpcChange={handleRpcChange} />
          </div>

          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default WalletButton;

import React from 'react';
import { ExternalLink, ArrowDownLeft, ArrowUpRight } from 'lucide-react';

interface TransactionMeta {
  preBalances: number[];
  postBalances: number[];
}

interface TransactionData {
  signatures: string[];
}

interface Transaction {
  meta?: TransactionMeta;
  transaction?: TransactionData;
  blockTime?: number;
}

interface TransactionCardProps {
  transaction: Transaction;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({ transaction }) => {
  const calculateSolAmount = (tx: Transaction): number => {
    if (!tx?.meta || !tx?.transaction) return 0;
    
    const preBalances = tx.meta.preBalances;
    const postBalances = tx.meta.postBalances;
    
    const balanceChange = (postBalances[0] - preBalances[0]) / 1e9;
    return balanceChange;
  };

  const formatDate = (timestamp?: number): string => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSignature = (tx: Transaction): string => {
    return tx?.transaction?.signatures?.[0] || '';
  };

  const openInExplorer = (signature: string): void => {
    if (signature) {
      window.open(`https://explorer.solana.com/tx/${signature}?cluster=devnet`, '_blank');
    }
  };

  const solAmount: number = calculateSolAmount(transaction);
  const isReceived: boolean = solAmount > 0;
  const signature: string = getSignature(transaction);
  const date: string = formatDate(transaction?.blockTime);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-full ${isReceived ? 'bg-green-100' : 'bg-red-100'}`}>
            {isReceived ? (
              <ArrowDownLeft className={`w-5 h-5 ${isReceived ? 'text-green-600' : 'text-red-600'}`} />
            ) : (
              <ArrowUpRight className={`w-5 h-5 ${isReceived ? 'text-green-600' : 'text-red-600'}`} />
            )}
          </div>
          
          <div>
            <div className="flex items-center space-x-2">
              <span className={`font-semibold text-lg ${isReceived ? 'text-green-600' : 'text-red-600'}`}>
                {isReceived ? '+' : ''}{Math.abs(solAmount).toFixed(4)} SOL
              </span>
              <span className="text-sm text-gray-500">
                {isReceived ? 'Received' : 'Sent'}
              </span>
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {date}
            </div>
          </div>
        </div>

        <button
          onClick={() => openInExplorer(signature)}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors duration-200"
          title="View on Solana Explorer"
        >
          <ExternalLink className="w-5 h-5" />
        </button>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-xs text-gray-500">
          <span className="font-medium">Signature: </span>
          <span className="font-mono">
            {signature ? `${signature.slice(0, 8)}...${signature.slice(-8)}` : 'Unknown'}
          </span>
        </div>
      </div>
    </div>
  );
};
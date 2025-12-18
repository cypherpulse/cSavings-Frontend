import { useState, useEffect } from 'react';
import { useCSavings } from '@/hooks/useCSavings';
import { formatBigInt, parseAmount } from '@/lib/format';
import { ArrowUpFromLine, Loader2, AlertCircle } from 'lucide-react';
import { formatUnits } from 'viem';

export function WithdrawCard() {
  const [amount, setAmount] = useState('');
  
  const {
    isConnected,
    isCorrectNetwork,
    userDeposited,
    isPending,
    isConfirming,
    isSuccess,
    error,
    withdraw,
    reset,
  } = useCSavings();

  const parsedAmount = parseAmount(amount);
  const canWithdraw = isConnected && isCorrectNetwork && parsedAmount > BigInt(0) && parsedAmount <= userDeposited;

  // Reset on success
  useEffect(() => {
    if (isSuccess) {
      setAmount('');
      reset();
    }
  }, [isSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWithdraw) return;
    
    reset();
    withdraw(parsedAmount);
  };

  const handleMax = () => {
    setAmount(formatUnits(userDeposited, 18));
  };

  const isLoading = isPending || isConfirming;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-secondary">
          <ArrowUpFromLine className="w-5 h-5 text-foreground" />
        </div>
        <h2 className="text-lg font-semibold">Withdraw cUSD</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Amount</span>
            <span className="text-muted-foreground">
              Deposited: <span className="font-mono">{formatBigInt(userDeposited)}</span> cUSD
            </span>
          </div>
          
          <div className="relative">
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="input-field w-full pr-20 font-mono text-lg"
              disabled={isLoading || !isConnected}
            />
            <button
              type="button"
              onClick={handleMax}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
              disabled={isLoading || !isConnected || userDeposited === BigInt(0)}
            >
              MAX
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{error.message || 'Transaction failed'}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!canWithdraw || isLoading}
          className="btn-secondary w-full flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {isConfirming ? 'Confirming...' : 'Withdrawing...'}
            </>
          ) : (
            'Withdraw'
          )}
        </button>
      </form>
    </div>
  );
}

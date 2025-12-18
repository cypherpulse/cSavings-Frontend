import { useState, useEffect } from 'react';
import { useCSavings } from '@/hooks/useCSavings';
import { formatBigInt, parseAmount } from '@/lib/format';
import { ArrowDownToLine, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { formatUnits } from 'viem';

export function DepositCard() {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState<'idle' | 'approving' | 'depositing'>('idle');
  
  const {
    isConnected,
    isCorrectNetwork,
    cusdBalance,
    cusdAllowance,
    isPending,
    isConfirming,
    isSuccess,
    error,
    approveCusd,
    deposit,
    reset,
  } = useCSavings();

  const parsedAmount = parseAmount(amount);
  const needsApproval = parsedAmount > BigInt(0) && cusdAllowance < parsedAmount;
  const canDeposit = isConnected && isCorrectNetwork && parsedAmount > BigInt(0) && parsedAmount <= cusdBalance;
  const isLoading = isPending || isConfirming;

  // Debug logging
  console.log('DepositCard Debug:', {
    isConnected,
    isCorrectNetwork,
    parsedAmount: parsedAmount.toString(),
    cusdBalance: cusdBalance.toString(),
    cusdAllowance: cusdAllowance.toString(),
    needsApproval,
    canDeposit,
    isLoading,
  });

  // Reset on success
  useEffect(() => {
    if (isSuccess) {
      if (step === 'approving') {
        // After approval, proceed to deposit
        setStep('depositing');
        deposit(parsedAmount);
      } else if (step === 'depositing') {
        setAmount('');
        setStep('idle');
        reset();
      }
    }
  }, [isSuccess, step]);

  // Reset step on error
  useEffect(() => {
    if (error) {
      setStep('idle');
    }
  }, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canDeposit) return;
    
    reset();
    
    if (needsApproval) {
      setStep('approving');
      approveCusd(parsedAmount);
    } else {
      setStep('depositing');
      deposit(parsedAmount);
    }
  };

  const handleMax = () => {
    setAmount(formatUnits(cusdBalance, 18));
  };

  const statusText = step === 'approving' 
    ? (isConfirming ? 'Confirming approval...' : 'Approving cUSD...')
    : step === 'depositing'
    ? (isConfirming ? 'Confirming deposit...' : 'Depositing...')
    : needsApproval
    ? 'Approve & Deposit'
    : 'Deposit';

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <ArrowDownToLine className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-lg font-semibold">Deposit cUSD</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Amount</span>
            <span className="text-muted-foreground">
              Balance: <span className="font-mono">{formatBigInt(cusdBalance)}</span> cUSD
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
              disabled={isLoading || !isConnected}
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
          disabled={!canDeposit || isLoading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {statusText}
            </>
          ) : (
            statusText
          )}
        </button>

        {/* Debug information */}
        <div className="text-xs text-muted-foreground space-y-1">
          {!isConnected && <div>⚠️ Connect your wallet</div>}
          {isConnected && !isCorrectNetwork && <div>⚠️ Switch to Celo Sepolia network</div>}
          {isConnected && isCorrectNetwork && parsedAmount === BigInt(0) && <div>⚠️ Enter an amount to deposit</div>}
          {isConnected && isCorrectNetwork && parsedAmount > BigInt(0) && parsedAmount > cusdBalance && <div>⚠️ Insufficient cUSD balance</div>}
          {canDeposit && !needsApproval && <div>✅ Ready to deposit</div>}
          {canDeposit && needsApproval && <div>✅ Ready to approve & deposit</div>}
        </div>

        {!isConnected && (
          <p className="text-center text-sm text-muted-foreground">
            Connect your wallet to deposit
          </p>
        )}

        {isConnected && !isCorrectNetwork && (
          <p className="text-center text-sm text-warning">
            Please switch to Celo Alfajores network
          </p>
        )}
      </form>
    </div>
  );
}

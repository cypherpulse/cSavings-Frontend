import { useEffect, useState } from 'react';
import { useCSavings } from '@/hooks/useCSavings';
import { formatBigInt } from '@/lib/format';
import { Gift, LogOut, Loader2, AlertCircle } from 'lucide-react';

type Action = 'idle' | 'claiming' | 'exiting';

export function ClaimExitCard() {
  const [currentAction, setCurrentAction] = useState<Action>('idle');
  
  const {
    isConnected,
    isCorrectNetwork,
    userEarned,
    userDeposited,
    isPending,
    isConfirming,
    isSuccess,
    error,
    claimRewards,
    exit,
    reset,
  } = useCSavings();

  const hasRewards = userEarned > BigInt(0);
  const hasDeposits = userDeposited > BigInt(0);
  const canClaim = isConnected && isCorrectNetwork && hasRewards;
  const canExit = isConnected && isCorrectNetwork && (hasRewards || hasDeposits);

  // Reset on success
  useEffect(() => {
    if (isSuccess) {
      setCurrentAction('idle');
      reset();
    }
  }, [isSuccess]);

  // Reset action on error
  useEffect(() => {
    if (error) {
      setCurrentAction('idle');
    }
  }, [error]);

  const handleClaim = () => {
    if (!canClaim) return;
    reset();
    setCurrentAction('claiming');
    claimRewards();
  };

  const handleExit = () => {
    if (!canExit) return;
    reset();
    setCurrentAction('exiting');
    exit();
  };

  const isLoading = isPending || isConfirming;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Gift className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-lg font-semibold">Claim & Exit</h2>
      </div>

      <div className="space-y-4">
        {/* Rewards Display */}
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">Claimable Rewards</p>
          <p className="text-2xl font-bold font-mono text-primary">
            {formatBigInt(userEarned)} cUSD
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{error.message || 'Transaction failed'}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleClaim}
            disabled={!canClaim || isLoading}
            className="btn-primary flex items-center justify-center gap-2"
          >
            {isLoading && currentAction === 'claiming' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isConfirming ? 'Confirming...' : 'Claiming...'}
              </>
            ) : (
              <>
                <Gift className="w-4 h-4" />
                Claim
              </>
            )}
          </button>

          <button
            onClick={handleExit}
            disabled={!canExit || isLoading}
            className="btn-danger flex items-center justify-center gap-2"
          >
            {isLoading && currentAction === 'exiting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isConfirming ? 'Confirming...' : 'Exiting...'}
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4" />
                Exit All
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Exit withdraws all deposits and claims pending rewards
        </p>
      </div>
    </div>
  );
}

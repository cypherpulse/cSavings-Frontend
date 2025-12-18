import { useState, useEffect } from 'react';
import { useCSavings } from '@/hooks/useCSavings';
import { formatBigInt, parseAmount } from '@/lib/format';
import { Shield, Settings, Coins, Loader2, AlertCircle, AlertTriangle } from 'lucide-react';
import { formatUnits } from 'viem';

export function AdminPanel() {
  const [newRate, setNewRate] = useState('');
  const [fundAmount, setFundAmount] = useState('');
  const [action, setAction] = useState<'idle' | 'rate' | 'approving' | 'funding'>('idle');
  
  const {
    isConnected,
    isCorrectNetwork,
    isOwner,
    rewardRate,
    cusdBalance,
    cusdAllowance,
    isPending,
    isConfirming,
    isSuccess,
    error,
    setRewardRate,
    approveCusd,
    fundRewards,
    reset,
  } = useCSavings();

  const parsedRate = parseAmount(newRate);
  const parsedFundAmount = parseAmount(fundAmount);
  const needsApprovalForFund = parsedFundAmount > BigInt(0) && cusdAllowance < parsedFundAmount;

  // Reset on success
  useEffect(() => {
    if (isSuccess) {
      if (action === 'approving') {
        // After approval, proceed to fund
        setAction('funding');
        fundRewards(parsedFundAmount);
      } else {
        setNewRate('');
        setFundAmount('');
        setAction('idle');
        reset();
      }
    }
  }, [isSuccess, action]);

  // Reset action on error
  useEffect(() => {
    if (error) {
      setAction('idle');
    }
  }, [error]);

  if (!isOwner) {
    return null;
  }

  const handleSetRate = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedRate === BigInt(0)) return;
    
    reset();
    setAction('rate');
    setRewardRate(parsedRate);
  };

  const handleFund = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedFundAmount === BigInt(0) || parsedFundAmount > cusdBalance) return;
    
    reset();
    
    if (needsApprovalForFund) {
      setAction('approving');
      approveCusd(parsedFundAmount);
    } else {
      setAction('funding');
      fundRewards(parsedFundAmount);
    }
  };

  const isLoading = isPending || isConfirming;

  return (
    <div className="glass-card p-6 border-warning/30">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-warning/10">
          <Shield className="w-5 h-5 text-warning" />
        </div>
        <h2 className="text-lg font-semibold">Admin Panel</h2>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-lg bg-warning/10 text-warning text-sm mb-6">
        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
        <span>Owner only – these actions affect all users</span>
      </div>

      <div className="space-y-6">
        {/* Current Rate Display */}
        <div className="p-4 rounded-lg bg-secondary/30">
          <p className="text-sm text-muted-foreground mb-1">Current Reward Rate</p>
          <p className="font-mono text-lg">{formatBigInt(rewardRate, 18, 12)} cUSD/second</p>
        </div>

        {/* Set Reward Rate Form */}
        <form onSubmit={handleSetRate} className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Settings className="w-4 h-4" />
            <span>Set New Reward Rate</span>
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={newRate}
              onChange={(e) => setNewRate(e.target.value)}
              placeholder="Rate in wei per second"
              className="input-field flex-1 font-mono text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={parsedRate === BigInt(0) || isLoading}
              className="btn-secondary px-4 flex items-center gap-2"
            >
              {isLoading && action === 'rate' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Set'
              )}
            </button>
          </div>
        </form>

        {/* Fund Rewards Form */}
        <form onSubmit={handleFund} className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Coins className="w-4 h-4" />
            <span>Fund Rewards Pool</span>
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={fundAmount}
              onChange={(e) => setFundAmount(e.target.value)}
              placeholder="Amount in cUSD"
              className="input-field flex-1 font-mono text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={parsedFundAmount === BigInt(0) || parsedFundAmount > cusdBalance || isLoading}
              className="btn-secondary px-4 flex items-center gap-2"
            >
              {isLoading && (action === 'approving' || action === 'funding') ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {action === 'approving' ? 'Approving...' : 'Funding...'}
                </>
              ) : needsApprovalForFund ? (
                'Approve & Fund'
              ) : (
                'Fund'
              )}
            </button>
          </div>
          
          <p className="text-xs text-muted-foreground">
            Your cUSD balance: {formatBigInt(cusdBalance)}
          </p>
        </form>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{error.message || 'Transaction failed'}</span>
          </div>
        )}
      </div>
    </div>
  );
}

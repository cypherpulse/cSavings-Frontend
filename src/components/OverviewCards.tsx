import { useCSavings } from '@/hooks/useCSavings';
import { formatBigInt, shortenAddress, calculateAPR } from '@/lib/format';
import { Wallet, TrendingUp, Coins, Award } from 'lucide-react';

export function OverviewCards() {
  const {
    isConnected,
    address,
    cusdBalance,
    userDeposited,
    userEarned,
    totalDeposits,
    rewardRate,
  } = useCSavings();

  const apr = calculateAPR(rewardRate, totalDeposits);

  return (
    <div className="grid gap-4 md:gap-6">
      {/* Your Position Card */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-primary/10">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Your Position</h2>
        </div>

        {isConnected ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">Wallet</span>
              <span className="font-mono text-sm">{shortenAddress(address || '')}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-secondary/30">
                <p className="stat-label mb-1">cUSD Balance</p>
                <p className="stat-value text-xl">{formatBigInt(cusdBalance)}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-secondary/30">
                <p className="stat-label mb-1">Deposited</p>
                <p className="stat-value text-xl text-primary">{formatBigInt(userDeposited)}</p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Pending Rewards</span>
                </div>
                <p className="text-xl font-bold font-mono text-primary">
                  {formatBigInt(userEarned)} cUSD
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Wallet className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Connect your wallet to view your position</p>
          </div>
        )}
      </div>

      {/* Vault Stats Card */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-accent/10">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <h2 className="text-lg font-semibold">Vault Stats</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2 mb-1">
              <Coins className="w-4 h-4 text-muted-foreground" />
              <span className="stat-label">Total Deposits</span>
            </div>
            <p className="stat-value text-xl">{formatBigInt(totalDeposits)} cUSD</p>
          </div>

          <div className="p-4 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="stat-label">Est. APR</span>
            </div>
            <p className="stat-value text-xl gradient-text">{apr}</p>
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-muted/30 text-xs text-muted-foreground">
          <p>Reward Rate: {formatBigInt(rewardRate, 18, 8)} cUSD/second</p>
        </div>
      </div>
    </div>
  );
}

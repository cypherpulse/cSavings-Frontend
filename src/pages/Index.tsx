import { ConnectWalletButton } from '@/components/ConnectWalletButton';
import { OverviewCards } from '@/components/OverviewCards';
import { DepositCard } from '@/components/DepositCard';
import { WithdrawCard } from '@/components/WithdrawCard';
import { ClaimExitCard } from '@/components/ClaimExitCard';
import { AdminPanel } from '@/components/AdminPanel';
import { useCSavings } from '@/hooks/useCSavings';
import { CHAIN_ID } from '@/lib/constants';
import { AlertTriangle, ExternalLink, Leaf } from 'lucide-react';

const Index = () => {
  const { isConnected, chainId, isCorrectNetwork } = useCSavings();

  return (
    <div className="min-h-screen bg-background">
      {/* Background glow effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10 glow-effect">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">cSavings</h1>
                <p className="text-xs text-muted-foreground">Celo cUSD Vault</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Network indicator */}
              {isConnected && (
                <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                  isCorrectNetwork 
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-destructive/10 text-destructive'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isCorrectNetwork ? 'bg-primary' : 'bg-destructive'}`} />
                  {isCorrectNetwork ? 'Celo Alfajores' : 'Wrong Network'}
                </div>
              )}
              
              <ConnectWalletButton />
            </div>
          </div>
        </div>
      </header>

      {/* Wrong network banner */}
      {isConnected && !isCorrectNetwork && (
        <div className="relative z-10 bg-destructive/10 border-b border-destructive/30">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-center gap-2 text-sm text-destructive">
              <AlertTriangle className="w-4 h-4" />
              <span>Wrong network – please switch to Celo Alfajores (Chain ID: {CHAIN_ID})</span>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero section */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Earn Rewards on Your <span className="gradient-text">cUSD</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Deposit cUSD into the vault and earn rewards over time. 
              Withdraw anytime with no lock-up period.
            </p>
          </div>

          {/* Two column layout */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left column - Overview */}
            <div>
              <OverviewCards />
            </div>

            {/* Right column - Actions */}
            <div className="space-y-6">
              <DepositCard />
              <WithdrawCard />
              <ClaimExitCard />
            </div>
          </div>

          {/* Admin Panel */}
          <div className="mt-8">
            <AdminPanel />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>Built on Celo Sepolia Testnet</p>
            <a 
              href={`${import.meta.env.VITE_CELO_SEPOLIA_EXPLORER || 'https://alfajores.celoscan.io/'}address/${import.meta.env.VITE_CSAVINGS_ADDRESS || '0x3EEa6861f1e749b35126f2A633237a9950dDc09d'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              View Contract
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

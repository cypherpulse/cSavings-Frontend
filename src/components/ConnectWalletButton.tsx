import { useAppKit } from '@reown/appkit/react';
import { useAccount } from 'wagmi';
import { Wallet, ChevronDown } from 'lucide-react';
import { shortenAddress } from '@/lib/format';

export function ConnectWalletButton() {
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();

  return (
    <button
      onClick={() => open()}
      className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all duration-200 text-sm font-medium"
    >
      <Wallet className="w-4 h-4 text-primary" />
      {isConnected ? (
        <>
          <span className="font-mono">{shortenAddress(address || '')}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </>
      ) : (
        <span>Connect Wallet</span>
      )}
    </button>
  );
}

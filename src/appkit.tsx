import { createAppKit } from '@reown/appkit/react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import type { AppKitNetwork } from '@reown/appkit/networks';
import { REOWN_PROJECT_ID, CHAIN_ID, CELO_SEPOLIA_RPC, CELO_SEPOLIA_EXPLORER } from './lib/constants';

// Custom Celo Alfajores (Sepolia) network definition
export const celoAlfajores: AppKitNetwork = {
  id: CHAIN_ID,
  name: 'Celo Sepolia',
  nativeCurrency: { 
    name: 'CELO', 
    symbol: 'CELO', 
    decimals: 18 
  },
  rpcUrls: { 
    default: { 
      http: [CELO_SEPOLIA_RPC] 
    } 
  },
  blockExplorers: { 
    default: { 
      name: 'Blockscout',
      url: CELO_SEPOLIA_EXPLORER 
    } 
  },
};

// Query client for React Query
const queryClient = new QueryClient();

// Reown AppKit project ID (configured via VITE_REOWN_PROJECT_ID environment variable)
const projectId = REOWN_PROJECT_ID;

// App metadata
const metadata = {
  name: 'cSavings',
  description: 'Earn rewards on your cUSD deposits on Celo',
  url: typeof window !== 'undefined' ? window.location.origin : (import.meta.env.VITE_APP_URL || 'https://csavings.app'),
  icons: [import.meta.env.VITE_APP_ICON || 'https://avatars.githubusercontent.com/u/37784886'],
};

// Networks configuration
const networks: [AppKitNetwork, ...AppKitNetwork[]] = [celoAlfajores];

// Create Wagmi adapter
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: false,
});

// Create AppKit instance
createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
    analytics: true,
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#4ade80',
    '--w3m-border-radius-master': '12px',
  },
});

// Export wagmi config for hooks
export const wagmiConfig = wagmiAdapter.wagmiConfig;

// Provider component
export function AppKitProvider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}

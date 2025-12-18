// Environment-based constants
export const CHAIN_ID = parseInt(import.meta.env.VITE_CHAIN_ID || '11142220');

export const CELO_SEPOLIA_RPC = import.meta.env.VITE_CELO_SEPOLIA_RPC || 'https://alfajores-forno.celo-testnet.org';
export const CELO_SEPOLIA_EXPLORER = import.meta.env.VITE_CELO_SEPOLIA_EXPLORER || 'https://alfajores.celoscan.io/';

// Contract addresses on Celo Sepolia
export const CSAVINGS_ADDRESS = import.meta.env.VITE_CSAVINGS_ADDRESS || '0x3EEa6861f1e749b35126f2A633237a9950dDc09d';
export const CUSD_ADDRESS = import.meta.env.VITE_CUSD_ADDRESS || '0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1';

// Token decimals
export const CUSD_DECIMALS = parseInt(import.meta.env.VITE_CUSD_DECIMALS || '18');

// Reown project ID
export const REOWN_PROJECT_ID = import.meta.env.VITE_REOWN_PROJECT_ID || 'YOUR_PROJECT_ID';

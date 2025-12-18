import { parseUnits, formatUnits } from 'viem';

/**
 * Format a bigint value to a human-readable string
 */
export function formatBigInt(
  value: bigint | undefined,
  decimals: number = 18,
  precision: number = 4
): string {
  if (value === undefined) return '0';
  
  const formatted = formatUnits(value, decimals);
  const num = parseFloat(formatted);
  
  if (num === 0) return '0';
  if (num < 0.0001) return '< 0.0001';
  
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: precision,
  });
}

/**
 * Parse a string amount to bigint
 */
export function parseAmount(input: string, decimals: number = 18): bigint {
  try {
    const trimmed = input.trim();
    if (!trimmed || trimmed === '0') return BigInt(0);
    
    // Remove any commas
    const cleaned = trimmed.replace(/,/g, '');
    
    return parseUnits(cleaned, decimals);
  } catch {
    return BigInt(0);
  }
}

/**
 * Shorten an address for display
 */
export function shortenAddress(address: string, chars: number = 4): string {
  if (!address) return '';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Calculate simple APR estimate from reward rate
 * This is a simplified calculation - actual APR depends on total deposits
 */
export function calculateAPR(rewardRate: bigint, totalDeposits: bigint): string {
  if (totalDeposits === BigInt(0)) return 'N/A';
  
  // Reward rate is per second, convert to annual
  const secondsPerYear = BigInt(365 * 24 * 60 * 60);
  const annualRewards = rewardRate * secondsPerYear;
  
  // Calculate percentage (multiply by 100)
  const aprBps = (annualRewards * BigInt(10000)) / totalDeposits;
  const apr = Number(aprBps) / 100;
  
  if (apr > 1000) return '> 1000%';
  return `${apr.toFixed(2)}%`;
}

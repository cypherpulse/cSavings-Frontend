import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { csavingsAbi } from '@/abi/cSavingsAbi';
import { erc20Abi } from '@/abi/erc20Abi';
import { CSAVINGS_ADDRESS, CUSD_ADDRESS, CHAIN_ID } from '@/lib/constants';
import { useEffect } from 'react';
import type { Abi } from 'viem';

export function useCSavings() {
  const { address, isConnected, chainId } = useAccount();
  const isCorrectNetwork = chainId === CHAIN_ID;

  // Read: Total deposits in vault
  const { data: totalDeposits, refetch: refetchTotalDeposits } = useReadContract({
    address: CSAVINGS_ADDRESS,
    abi: csavingsAbi,
    functionName: 'totalDeposits',
    query: { enabled: isConnected && isCorrectNetwork },
  });

  // Read: Reward rate
  const { data: rewardRate, refetch: refetchRewardRate } = useReadContract({
    address: CSAVINGS_ADDRESS,
    abi: csavingsAbi,
    functionName: 'rewardRate',
    query: { enabled: isConnected && isCorrectNetwork },
  });

  // Read: Contract owner
  const { data: owner } = useReadContract({
    address: CSAVINGS_ADDRESS,
    abi: csavingsAbi,
    functionName: 'owner',
    query: { enabled: isConnected && isCorrectNetwork },
  });

  // Read: User's deposited balance
  const { data: userDeposited, refetch: refetchUserDeposited } = useReadContract({
    address: CSAVINGS_ADDRESS,
    abi: csavingsAbi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && isCorrectNetwork && !!address },
  });

  // Read: User's earned rewards
  const { data: userEarned, refetch: refetchUserEarned } = useReadContract({
    address: CSAVINGS_ADDRESS,
    abi: csavingsAbi,
    functionName: 'earned',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && isCorrectNetwork && !!address },
  });

  // Read: User's cUSD wallet balance
  const { data: cusdBalance, refetch: refetchCusdBalance } = useReadContract({
    address: CUSD_ADDRESS,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && isCorrectNetwork && !!address },
  });

  // Read: cUSD allowance for cSavings contract
  const { data: cusdAllowance, refetch: refetchAllowance } = useReadContract({
    address: CUSD_ADDRESS,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address ? [address, CSAVINGS_ADDRESS] : undefined,
    query: { enabled: isConnected && isCorrectNetwork && !!address },
  });

  // Write contract hook
  const { writeContractAsync, data: txHash, isPending, error, reset } = useWriteContract();

  // Wait for transaction receipt
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  // Refetch all data after successful transaction
  useEffect(() => {
    if (isSuccess) {
      refetchTotalDeposits();
      refetchUserDeposited();
      refetchUserEarned();
      refetchCusdBalance();
      refetchAllowance();
      refetchRewardRate();
    }
  }, [isSuccess]);

  // Helper to write contract with proper typing
  const write = async (params: {
    address: `0x${string}`;
    abi: Abi;
    functionName: string;
    args?: readonly unknown[];
  }) => {
    try {
      await writeContractAsync(params as any);
    } catch (e) {
      console.error('Contract write error:', e);
      throw e;
    }
  };

  // Approve cUSD
  const approveCusd = (amount: bigint) => {
    write({
      address: CUSD_ADDRESS,
      abi: erc20Abi as unknown as Abi,
      functionName: 'approve',
      args: [CSAVINGS_ADDRESS, amount],
    });
  };

  // Deposit
  const deposit = (amount: bigint) => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'deposit',
      args: [amount],
    });
  };

  // Withdraw
  const withdraw = (amount: bigint) => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'withdraw',
      args: [amount],
    });
  };

  // Claim rewards
  const claimRewards = () => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'claimRewards',
    });
  };

  // Exit (withdraw all + claim)
  const exit = () => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'exit',
    });
  };

  // Admin: Set reward rate
  const setRewardRate = (newRate: bigint) => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'setRewardRate',
      args: [newRate],
    });
  };

  // Admin: Fund rewards
  const fundRewards = (amount: bigint) => {
    write({
      address: CSAVINGS_ADDRESS,
      abi: csavingsAbi as unknown as Abi,
      functionName: 'fundRewards',
      args: [amount],
    });
  };

  const isOwner = owner && address && owner.toLowerCase() === address.toLowerCase();

  return {
    // Connection state
    isConnected,
    isCorrectNetwork,
    address,
    chainId,

    // Read data
    totalDeposits: totalDeposits ?? BigInt(0),
    rewardRate: rewardRate ?? BigInt(0),
    userDeposited: userDeposited ?? BigInt(0),
    userEarned: userEarned ?? BigInt(0),
    cusdBalance: cusdBalance ?? BigInt(0),
    cusdAllowance: cusdAllowance ?? BigInt(0),
    owner,
    isOwner,

    // Transaction state
    isPending,
    isConfirming,
    isSuccess,
    error,
    txHash,
    reset,

    // Actions
    approveCusd,
    deposit,
    withdraw,
    claimRewards,
    exit,
    setRewardRate,
    fundRewards,

    // Refetch
    refetchAll: () => {
      refetchTotalDeposits();
      refetchUserDeposited();
      refetchUserEarned();
      refetchCusdBalance();
      refetchAllowance();
      refetchRewardRate();
    },
  };
}

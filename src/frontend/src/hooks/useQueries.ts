import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { AdSenseAccount } from '../backend';

export function useGetAllAccounts() {
  const { actor, isFetching } = useActor();

  return useQuery<AdSenseAccount[]>({
    queryKey: ['accounts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAccounts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAccount(accountId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<AdSenseAccount | null>({
    queryKey: ['account', accountId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getAccount(accountId);
      } catch (error) {
        console.error('Error fetching account:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!accountId,
  });
}

export function useAddAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (account: AdSenseAccount) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addAccount(account);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    },
  });
}

export function useUpdateAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (account: AdSenseAccount) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateAccount(account);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      queryClient.invalidateQueries({ queryKey: ['account', variables.accountId] });
    },
  });
}

export function useDeleteAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (accountId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteAccount(accountId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    },
  });
}

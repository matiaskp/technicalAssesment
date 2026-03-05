import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { salesService } from '../services/api';
import type { Transaction } from '../types';

export const useSummary = () => {
  return useQuery({
    queryKey: ['summary'],
    queryFn: salesService.getSummary,
  });
};

export const useMonthlyRevenue = () => {
  return useQuery({
    queryKey: ['monthlyRevenue'],
    queryFn: salesService.getMonthlyRevenue,
  });
};

export const useTopProducts = (limit = 5) => {
  return useQuery({
    queryKey: ['topProducts', limit],
    queryFn: () => salesService.getTopProducts(limit),
  });
};

export const useRegions = () => {
  return useQuery({
    queryKey: ['regions'],
    queryFn: salesService.getRegions,
  });
};

export const useTransactions = (params: { page: number; page_size: number; sort_by?: string; order?: string }) => {
  return useQuery({
    queryKey: ['transactions', params],
    queryFn: () => salesService.getTransactions(params),
  });
};

export const useTransaction = (id: string | null) => {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => salesService.getTransaction(id!),
    enabled: !!id,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: salesService.createTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
    },
  });
};

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, transaction }: { id: string; transaction: Partial<Transaction> }) =>
      salesService.updateTransaction(id, transaction),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['transaction'] });
    },
  });
};

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: salesService.deleteTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};

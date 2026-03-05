import axios from 'axios';
import type { Transaction, Summary, MonthlyRevenue, TopProduct, RegionRevenue, PaginatedResponse } from '../types/index';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
});

export const salesService = {
  getSummary: async () => {
    const { data } = await api.get<Summary>('/sales/summary');
    return data;
  },
  getMonthlyRevenue: async () => {
    const { data } = await api.get<MonthlyRevenue[]>('/sales/monthly-revenue');
    return data;
  },
  getTopProducts: async (limit = 5) => {
    const { data } = await api.get<TopProduct[]>(`/sales/top-products?limit=${limit}`);
    return data;
  },
  getRegions: async () => {
    const { data } = await api.get<RegionRevenue[]>('/sales/by-region');
    return data;
  },
  getTransactions: async (params: { page: number; page_size: number; sort_by?: string; order?: string }) => {
    const { data } = await api.get<PaginatedResponse<Transaction>>('/sales', { params });
    return data;
  },
  getTransaction: async (id: string) => {
    const { data } = await api.get<Transaction>(`/sales/${id}`);
    return data;
  },
  createTransaction: async (transaction: Partial<Transaction>) => {
    const { data } = await api.post('/sales', transaction);
    return data;
  },
  updateTransaction: async (id: string, transaction: Partial<Transaction>) => {
    const { data } = await api.patch(`/sales/${id}`, transaction);
    return data;
  },
  deleteTransaction: async (id: string) => {
    const { data } = await api.delete(`/sales/${id}`);
    return data;
  },
  filterTransactions: async (filters: Record<string, string | number | undefined>) => {
    const { data } = await api.post<Transaction[]>('/sales/filter', filters);
    return data;
  }
};

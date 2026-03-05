import type { Transaction } from '../types';

export const transformData = (data: Transaction[]): Transaction[] => {
  return data.map(item => ({
    ...item,
    total_usd: Number(item.total_usd) || 0,
    unit_price_usd: Number(item.unit_price_usd) || 0,
    quantity: Number(item.quantity) || 0,
    discount_pct: Number(item.discount_pct) || 0,
    date: new Date(item.date).toISOString()
  }));
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

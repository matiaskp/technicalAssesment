export interface Transaction {
  transaction_id: string;
  date: string;
  product_id: string;
  region: string;
  quantity: number;
  unit_price_usd: number;
  discount_pct: number;
  total_usd: number;
  discount_amount_usd: number;
  status: string;
  customer_id: string;
  currency: string;
  channel: string;
  salesperson_id: string;
}

export interface Summary {
  total_revenue: number;
  total_transactions: number;
  avg_order_value: number;
  refund_rate: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface TopProduct {
  product_id: string;
  product: string;
  revenue: number;
}

export interface RegionRevenue {
  region: string;
  revenue: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
}

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useSummary, useMonthlyRevenue, useTopProducts, useRegions } from '../hooks/useSales';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#00c49f'];

export const Dashboard: React.FC = () => {
  const { data: summary, isLoading: isSummaryLoading } = useSummary();
  const { data: monthly, isLoading: isMonthlyLoading } = useMonthlyRevenue();
  const { data: topProducts, isLoading: isProductsLoading } = useTopProducts(5);
  const { data: regions, isLoading: isRegionsLoading } = useRegions();

  if (isSummaryLoading) return <SkeletonCards />;

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">KPI Dashboard</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          title="Total Revenue (USD)" 
          value={`$${summary?.total_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
        />
        <Card 
          title="Total Transactions" 
          value={summary?.total_transactions.toLocaleString() || 0} 
        />
        <Card 
          title="Avg Order Value" 
          value={`$${summary?.avg_order_value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
        />
        <Card 
          title="Refund Rate" 
          value={`${summary?.refund_rate.toFixed(2)}%`} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Revenue Line Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">Monthly Revenue Trend</h2>
          <div className="h-[300px]">
            {isMonthlyLoading ? <div className="h-full bg-gray-100 animate-pulse rounded" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Top Products Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">Top 5 Products by Revenue</h2>
          <div className="h-[300px]">
            {isProductsLoading ? <div className="h-full bg-gray-100 animate-pulse rounded" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProducts}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="product" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Sales by Region Donut */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">Sales by Region</h2>
          <div className="h-[300px]">
            {isRegionsLoading ? <div className="h-full bg-gray-100 animate-pulse rounded" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Legend />
                  <Pie
                    data={regions}
                    dataKey="revenue"
                    nameKey="region"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                  >
                    {regions?.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Card: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border">
    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h4>
    <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
  </div>
);

const SkeletonCards = () => (
  <div className="p-8 space-y-8 animate-pulse">
    <div className="h-10 w-48 bg-gray-200 rounded" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-200 rounded-xl" />)}
    </div>
  </div>
);

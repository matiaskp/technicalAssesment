import React, { useState } from 'react';
import { useTransactions, useDeleteTransaction } from '../hooks/useSales';
import type { Transaction } from '../types';
import { ChevronUp, ChevronDown, Edit, Trash2, Plus, Download, Search } from 'lucide-react';

export const TransactionsTable: React.FC = () => {
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>('date');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading } = useTransactions({ page, page_size: 10, sort_by: sortBy, order });
  const deleteMutation = useDeleteTransaction();

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setOrder(order === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setOrder('asc');
    }
  };

  const exportToCSV = () => {
    if (!data?.items) return;
    const headers = ['ID', 'Date', 'Region', 'Quantity', 'Unit Price', 'Total USD', 'Status'];
    const csvContent = [
      headers.join(','),
      ...data.items.map(t => [
        t.transaction_id,
        t.date,
        t.region,
        t.quantity,
        t.unit_price_usd,
        t.total_usd,
        t.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'transactions.csv');
    link.click();
  };

  if (isLoading) return <div className="p-8">Loading Transactions...</div>;

  return (
    <div className="p-8 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Transactions</h2>
        <div className="flex gap-4">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 transition"
          >
            <Download size={18} /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            <Plus size={18} /> New Transaction
          </button>
        </div>
      </div>

      <div className="flex gap-4 items-center bg-white p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {/* Filters would go here */}
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-600">ID</th>
              <SortableHeader label="Date" field="date" activeField={sortBy} order={order} onSort={handleSort} />
              <th className="px-6 py-4 font-semibold text-gray-600">Region</th>
              <SortableHeader label="Qty" field="quantity" activeField={sortBy} order={order} onSort={handleSort} />
              <SortableHeader label="Total USD" field="total_usd" activeField={sortBy} order={order} onSort={handleSort} />
              <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data?.items.map((t: Transaction) => (
              <tr key={t.transaction_id} className="hover:bg-gray-50 transition cursor-pointer">
                <td className="px-6 py-4 font-medium text-blue-600">{t.transaction_id}</td>
                <td className="px-6 py-4">{new Date(t.date).toLocaleDateString()}</td>
                <td className="px-6 py-4">{t.region}</td>
                <td className="px-6 py-4">{t.quantity}</td>
                <td className="px-6 py-4">${t.total_usd.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase ${
                    t.status === 'completed' ? 'bg-green-100 text-green-700' : 
                    t.status === 'refunded' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600"><Edit size={18} /></button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if(confirm('Are you sure?')) deleteMutation.mutate(t.transaction_id);
                      }}
                      className="p-2 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center px-2">
        <span className="text-sm text-gray-500">
          Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, data?.total || 0)} of {data?.total} transactions
        </span>
        <div className="flex gap-2">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-50"
          >
            Previous
          </button>
          <button 
            disabled={page >= (data?.pages || 0)}
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

const SortableHeader: React.FC<{ label: string; field: string; activeField: string; order: 'asc' | 'desc'; onSort: (f: string) => void }> = ({ label, field, activeField, order, onSort }) => (
  <th className="px-6 py-4 font-semibold text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => onSort(field)}>
    <div className="flex items-center gap-1">
      {label}
      {activeField === field ? (
        order === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
      ) : <ChevronDown size={16} className="opacity-0" />}
    </div>
  </th>
);

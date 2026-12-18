import React, { useMemo, useState } from 'react';
import {
  Search,
  ArrowUpDown,
  FileDown,
  Download,
  RotateCcw,
} from 'lucide-react';
import { BennettPayStore, UnifiedTransaction } from '../types/finance';
import { buildUnifiedTransactions, formatINR } from '../data/bennettData';
import { StatusBadge } from './StatusBadge';

interface PaymentHistoryViewProps {
  store: BennettPayStore;
  onDownloadRowReceipt: (txn: UnifiedTransaction) => void;
  onDownloadSummary: () => void;
}

type SortOrder = 'DATE_DESC' | 'DATE_ASC' | 'AMOUNT_DESC' | 'AMOUNT_ASC';

export const PaymentHistoryView: React.FC<PaymentHistoryViewProps> = ({
  store,
  onDownloadRowReceipt,
  onDownloadSummary,
}) => {
  const { settings } = store;
  const allTransactions = useMemo(() => buildUnifiedTransactions(store), [store]);

  const [search, setSearch] = useState('');
  const [semesterFilter, setSemesterFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<SortOrder>('DATE_DESC');

  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allTransactions
      .filter((t) => {
        if (semesterFilter !== 'ALL' && t.semesterNumber !== Number(semesterFilter)) {
          return false;
        }
        if (categoryFilter !== 'ALL' && t.category !== categoryFilter) {
          return false;
        }
        if (statusFilter !== 'ALL' && t.status !== statusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          t.id.toLowerCase().includes(q) ||
          t.documentNumber.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.displayDate.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          String(t.amount).includes(q)
        );
      })
      .sort((a, b) => {
        if (sortOrder === 'DATE_DESC') return b.dateISO.localeCompare(a.dateISO);
        if (sortOrder === 'DATE_ASC') return a.dateISO.localeCompare(b.dateISO);
        if (sortOrder === 'AMOUNT_DESC') return b.amount - a.amount;
        return a.amount - b.amount;
      });
  }, [allTransactions, search, semesterFilter, categoryFilter, statusFilter, sortOrder]);

  const filteredTotal = useMemo(
    () => filtered.reduce((acc, t) => acc + t.amount, 0),
    [filtered],
  );

  const handleResetFilters = () => {
    setSearch('');
    setSemesterFilter('ALL');
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
    setSortOrder('DATE_DESC');
  };

  const handleExportCSV = () => {
    const headers = [
      'Transaction ID',
      'Document Number',
      'Semester',
      'Payment Date',
      'Description',
      'Amount (INR)',
      'Category',
      'Payment Status',
    ];
    const rows = filtered.map((t) => [
      t.id,
      t.documentNumber,
      t.semester,
      t.displayDate,
      `"${t.description.replaceAll('"', '""')}"`,
      t.amount,
      t.category,
      t.status,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BennettPay_Transaction_History_${store.student.enrollmentNumber}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const rowPad = settings.compactTables ? 'py-2.5' : 'py-3.5';

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Filter & Controls Toolbar */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#101B35]">
              Complete Transaction History
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing <span className="font-mono font-semibold text-[#101B35]">{filtered.length}</span>{' '}
              of {allTransactions.length} verified records · Filtered Total:{' '}
              <span className="font-mono font-semibold text-[#2855C7] tabular-nums">
                {fmt(filteredTotal)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onDownloadSummary}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Summary PDF</span>
            </button>
          </div>
        </div>

        {/* Search & Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-2 border-t border-slate-100">
          <div className="relative lg:col-span-2">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, doc no, description..."
              className="w-full rounded-xl border border-slate-200 bg-[#F9FAFC] pl-9 pr-3 py-2 text-xs text-[#101B35] placeholder:text-slate-400 focus:border-[#2855C7] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by semester"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F9FAFC] px-3 py-2 text-xs font-medium text-[#101B35] focus:border-[#2855C7] focus:bg-white focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Semesters</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
          </select>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F9FAFC] px-3 py-2 text-xs font-medium text-[#101B35] focus:border-[#2855C7] focus:bg-white focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Categories</option>
            <option value="University Ledger">University Ledger</option>
            <option value="ECED Extra Course">ECED Extra Course</option>
            <option value="Internship Fee">Internship Fee</option>
          </select>

          <select
            aria-label="Filter by payment status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F9FAFC] px-3 py-2 text-xs font-medium text-[#101B35] focus:border-[#2855C7] focus:bg-white focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="PAID">PAID</option>
            <option value="FULLY PAID">FULLY PAID</option>
            <option value="PARTIALLY PAID">PARTIALLY PAID</option>
            <option value="PENDING">PENDING</option>
          </select>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <ArrowUpDown
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              <select
                aria-label="Sort transactions"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="w-full rounded-xl border border-slate-200 bg-[#F9FAFC] pl-8 pr-2 py-2 text-xs font-medium text-[#101B35] focus:border-[#2855C7] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="DATE_DESC">Date (Newest)</option>
                <option value="DATE_ASC">Date (Oldest)</option>
                <option value="AMOUNT_DESC">Amount (High–Low)</option>
                <option value="AMOUNT_ASC">Amount (Low–High)</option>
              </select>
            </div>
            {(search ||
              semesterFilter !== 'ALL' ||
              categoryFilter !== 'ALL' ||
              statusFilter !== 'ALL') && (
              <button
                type="button"
                onClick={handleResetFilters}
                title="Reset all filters"
                aria-label="Reset all filters"
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-[#101B35] hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Transaction Table */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-[#F9FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-5">Transaction ID</th>
                <th className="py-3 px-4">Document No.</th>
                <th className="py-3 px-4">Semester</th>
                <th className="py-3 px-4">Payment Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Payment Status</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center space-y-3">
                    <p className="text-sm font-medium text-slate-600">
                      No transactions found for the selected filters.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2855C7] text-xs font-semibold text-white cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filtered.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className={`${rowPad} px-5 font-mono text-xs font-medium text-[#101B35] whitespace-nowrap`}>
                      {txn.id}
                    </td>
                    <td className={`${rowPad} px-4 font-mono text-xs text-slate-600 whitespace-nowrap`}>
                      {txn.documentNumber}
                    </td>
                    <td className={`${rowPad} px-4 text-xs font-semibold text-[#2855C7] whitespace-nowrap`}>
                      {txn.semester}
                    </td>
                    <td className={`${rowPad} px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums`}>
                      {txn.displayDate}
                    </td>
                    <td className={`${rowPad} px-4 text-xs sm:text-sm text-[#101B35] max-w-xs truncate`}>
                      {txn.description}
                    </td>
                    <td className={`${rowPad} px-4 text-xs text-slate-600 whitespace-nowrap`}>
                      {txn.category}
                    </td>
                    <td className={`${rowPad} px-4 whitespace-nowrap`}>
                      <StatusBadge status={txn.status} />
                    </td>
                    <td className={`${rowPad} px-4 text-right font-mono font-semibold text-[#101B35] whitespace-nowrap tabular-nums`}>
                      {fmt(txn.amount)}
                    </td>
                    <td className={`${rowPad} px-5 text-right whitespace-nowrap`}>
                      <button
                        type="button"
                        onClick={() => onDownloadRowReceipt(txn)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-[#101B35] hover:text-white hover:border-[#101B35] px-2.5 py-1.5 text-[11px] font-semibold text-[#101B35] transition-colors cursor-pointer"
                      >
                        <FileDown className="h-3.5 w-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

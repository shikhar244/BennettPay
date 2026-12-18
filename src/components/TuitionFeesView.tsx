import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  FileDown,
  Calendar,
  Info,
} from 'lucide-react';
import { BennettPayStore } from '../types/finance';
import {
  computeFinancialTotals,
  formatINR,
  groupTransactionsBySemester,
} from '../data/bennettData';
import { StatusBadge } from './StatusBadge';

interface TuitionFeesViewProps {
  store: BennettPayStore;
  onDownloadStatement: () => void;
}

export const TuitionFeesView: React.FC<TuitionFeesViewProps> = ({
  store,
  onDownloadStatement,
}) => {
  const { settings, universityTransactions } = store;
  const totals = computeFinancialTotals(store);
  const semesterGroups = useMemo(
    () => groupTransactionsBySemester(universityTransactions),
    [universityTransactions],
  );

  const [expandedSemesters, setExpandedSemesters] = useState<number[]>([5, 1]);
  const [searchQuery, setSearchQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState<string>('ALL');

  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  const toggleSemester = (sem: number) => {
    setExpandedSemesters((prev) =>
      prev.includes(sem) ? prev.filter((s) => s !== sem) : [...prev, sem],
    );
  };

  const expandAll = () => setExpandedSemesters([1, 2, 3, 4, 5]);
  const collapseAll = () => setExpandedSemesters([]);

  const filteredTableRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return universityTransactions
      .filter((t) => {
        if (semesterFilter !== 'ALL' && t.semester !== Number(semesterFilter)) {
          return false;
        }
        if (!q) return true;
        return (
          t.id.toLowerCase().includes(q) ||
          t.displayDate.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.semesterLabel.toLowerCase().includes(q) ||
          String(t.amount).includes(q)
        );
      })
      .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
  }, [universityTransactions, searchQuery, semesterFilter]);

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Summary Header Banner */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-xl font-bold text-[#101B35]">
              Tuition &amp; University Payment Ledger
            </h2>
            <StatusBadge status="PAID" />
          </div>
          <p className="text-sm text-slate-600 flex items-start gap-2">
            <Info className="h-4 w-4 text-[#2855C7] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Total recorded university payments across Semesters 1–5 equal{' '}
              <strong className="font-mono text-[#101B35]">
                {fmt(totals.universityTotal)}
              </strong>
              . Entries reflect general university payment ledgers and are not exclusively tuition.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={expandAll}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#101B35] cursor-pointer whitespace-nowrap"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer whitespace-nowrap"
          >
            Collapse All
          </button>
          <button
            type="button"
            onClick={onDownloadStatement}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <FileDown className="h-4 w-4" />
            <span>University Fee Statement</span>
          </button>
        </div>
      </section>

      {/* Expandable Semester 1-5 Cards */}
      <section aria-label="Semester-wise Payment Cards" className="space-y-4">
        {semesterGroups.map((group) => {
          const isOpen = expandedSemesters.includes(group.semester);
          return (
            <div
              key={group.semester}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-colors hover:border-slate-300"
            >
              <button
                type="button"
                onClick={() => toggleSemester(group.semester)}
                aria-expanded={isOpen}
                className="w-full px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F9FAFC] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-[220px]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101B35] text-white font-display font-bold text-sm tabular-nums">
                    S{group.semester}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101B35]">
                      {group.label}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {group.academicTerm} · {group.transactions.length}{' '}
                      {group.transactions.length === 1 ? 'transaction' : 'transactions'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 ml-auto">
                  <StatusBadge status={group.status} />
                  <div className="text-right">
                    <p className="text-[11px] font-medium text-slate-500">Semester Total</p>
                    <p className="font-mono text-base sm:text-lg font-bold text-[#101B35] tabular-nums">
                      {fmt(group.total)}
                    </p>
                  </div>
                  <span className="p-1.5 rounded-lg text-slate-400">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 bg-[#F9FAFC]/60 px-6 py-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          <th className="py-2.5 pr-4">Reference ID</th>
                          <th className="py-2.5 px-4">Payment Date</th>
                          <th className="py-2.5 px-4">Description</th>
                          <th className="py-2.5 px-4">Status</th>
                          <th className="py-2.5 pl-4 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/60 text-sm">
                        {group.transactions.map((txn) => (
                          <tr key={txn.id} className="hover:bg-white transition-colors">
                            <td className="py-3 pr-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                              {txn.id}
                            </td>
                            <td className="py-3 px-4 text-xs sm:text-sm text-[#101B35] whitespace-nowrap tabular-nums">
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                                {txn.displayDate}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-xs sm:text-sm text-slate-700">
                              {txn.description}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <StatusBadge status={txn.status} />
                            </td>
                            <td className="py-3 pl-4 text-right font-mono font-semibold text-[#101B35] whitespace-nowrap tabular-nums">
                              {fmt(txn.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-slate-200 bg-white/80">
                          <td
                            colSpan={4}
                            className="py-3 pr-4 text-xs font-semibold text-slate-600"
                          >
                            {group.label} Total ({group.transactions.length} recorded payments)
                          </td>
                          <td className="py-3 pl-4 text-right font-mono text-sm font-bold text-[#2855C7] tabular-nums">
                            {fmt(group.total)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Complete University Ledger Table with Search & Semester Filter */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              All University Ledger Transactions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Search across dates, amounts, and descriptions ({filteredTableRows.length} entries shown)
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search date, description, amount..."
                className="w-full sm:w-64 rounded-xl border border-slate-200 bg-[#F9FAFC] pl-9 pr-3 py-2 text-xs text-[#101B35] placeholder:text-slate-400 focus:border-[#2855C7] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by semester"
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-[#F9FAFC] px-3 py-2 text-xs font-medium text-[#101B35] focus:border-[#2855C7] focus:bg-white focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Semesters (1–5)</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F9FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-6">Transaction ID</th>
                <th className="py-3 px-4">Semester</th>
                <th className="py-3 px-4">Payment Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredTableRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                    No transactions match your search or semester filter.
                  </td>
                </tr>
              ) : (
                filteredTableRows.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-6 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {txn.id}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#2855C7] whitespace-nowrap">
                      {txn.semesterLabel}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                      {txn.displayDate}
                    </td>
                    <td className="py-3 px-4 text-xs sm:text-sm text-[#101B35]">
                      {txn.description}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusBadge status={txn.status} />
                    </td>
                    <td className="py-3 px-6 text-right font-mono font-semibold text-[#101B35] whitespace-nowrap tabular-nums">
                      {fmt(txn.amount)}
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

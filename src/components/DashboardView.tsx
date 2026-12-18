import React from 'react';
import {
  Landmark,
  Briefcase,
  Cpu,
  Wallet,
  Scale,
  ArrowUpRight,
  FileDown,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { BennettPayStore, NavPage } from '../types/finance';
import {
  buildUnifiedTransactions,
  computeFinancialTotals,
  formatINR,
  groupTransactionsBySemester,
} from '../data/bennettData';
import { StatusBadge } from './StatusBadge';
import { StudentAvatar } from './StudentAvatar';

interface DashboardViewProps {
  store: BennettPayStore;
  onNavigate: (page: NavPage) => void;
  onDownloadSummary: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  store,
  onNavigate,
  onDownloadSummary,
}) => {
  const { student, settings } = store;
  const totals = computeFinancialTotals(store);
  const semesterGroups = groupTransactionsBySemester(store.universityTransactions);
  const recentTxns = buildUnifiedTransactions(store)
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0, 5);

  const chartData = semesterGroups.map((g) => ({
    name: `Sem ${g.semester}`,
    amount: g.total,
    txns: g.transactions.length,
  }));

  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Greeting & Student Strip */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white rounded-2xl border border-slate-200/90 p-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#101B35] tracking-tight [text-wrap:balance]">
            Welcome Back, Shikhar!
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Manage your university fees, payments and financial records in one place.
          </p>
        </div>

        {/* Compact Student Identity Strip */}
        <div className="flex items-center gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
          <StudentAvatar
            name={student.name}
            initials={student.initials}
            className="h-11 w-11 rounded-xl ring-1 ring-slate-200"
            textClassName="text-sm"
          />
          <div className="text-xs space-y-0.5">
            <p className="font-display font-bold text-sm text-[#101B35]">{student.name}</p>
            <p className="text-slate-500 font-mono tabular-nums">
              {student.enrollmentNumber} · {student.programCode}
            </p>
            <p className="text-slate-500">
              {student.currentSemester} · {student.batch} ({student.intake})
            </p>
          </div>
        </div>
      </section>

      {/* Five Financial Overview Cards */}
      <section aria-label="Financial Overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        {/* Card 1: Tuition / University Fee Payments */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#2855C7]/40 transition-colors">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">
                Tuition / University Fee Payments
              </p>
              <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(totals.universityTotal)}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2855C7]">
              <Landmark className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            General university ledger across Semesters 1–5 (12 entries; includes institutional charges, not exclusively tuition).
          </p>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <StatusBadge status="PAID" />
            <button
              type="button"
              onClick={() => onNavigate('tuition')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <span>View Semesters</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: Internship Fee */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#2855C7]/40 transition-colors">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Internship Fee</p>
              <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(totals.internshipPaid)}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#2855C7]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {store.internship.subject} · {store.internship.semester} · {store.internship.paymentDate} ({store.internship.paymentTime}).
          </p>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <StatusBadge status={store.internship.status} />
            <button
              type="button"
              onClick={() => onNavigate('internship')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <span>View Receipt</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 3: Extra Course Fee (ECED) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#2855C7]/40 transition-colors">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Extra Course Fee (ECED)</p>
              <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(totals.ecedPaid)}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Doc {store.eced.documentNumber} ({store.eced.documentDate}) · Tuition {fmt(84000)} + Exam {fmt(6000)} · Remaining {fmt(totals.ecedRemaining)}.
          </p>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <StatusBadge status={store.eced.status} />
            <button
              type="button"
              onClick={() => onNavigate('eced')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <span>View Statement</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 4: Total Recorded Payments */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#2855C7]/40 transition-colors">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Total Recorded Payments</p>
              <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(totals.combinedRecordedPayments)}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101B35] text-[#35B9E9]">
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            University Ledger {fmt(totals.universityTotal)} + ECED {fmt(totals.ecedPaid)} + Internship {fmt(totals.internshipPaid)}.
          </p>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <StatusBadge status="PAID" />
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <span>Full Ledger</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 5: Outstanding Balance */}
        <div className="sm:col-span-2 lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#2855C7]/40 transition-colors">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Outstanding Balance</p>
              <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(totals.verifiedOutstandingBalance)}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            ECED Remaining Balance: {fmt(totals.ecedRemaining)} · All recorded university and internship ledgers settled.
          </p>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <StatusBadge
              status={totals.verifiedOutstandingBalance === 0 ? 'FULLY PAID' : 'PARTIALLY PAID'}
            />
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <span>View Analytics</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Middle Split: Semester Chart + Student Profile Card */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Semester Comparison Chart */}
        <section className="xl:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#101B35]">
                University Payment Ledger by Semester
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Semesters 1–5 verified totals · Combined {fmt(totals.universityTotal)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              Detailed Analytics
            </button>
          </div>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#475569', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  formatter={(value) => [fmt(Number(value ?? 0)), 'Recorded Payments']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 12px rgba(16,27,53,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="amount" fill="#2855C7" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Student Profile Summary Card */}
        <section className="xl:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <StudentAvatar
                name={student.name}
                initials={student.initials}
                className="h-12 w-12 rounded-xl ring-1 ring-slate-200"
                textClassName="text-base"
              />
              <div>
                <h3 className="font-display text-base font-bold text-[#101B35]">
                  {student.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono tabular-nums">
                  {student.enrollmentNumber}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              Full Profile
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs sm:text-sm">
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">University Roll No.</span>
              <span className="font-mono font-semibold text-[#101B35] tabular-nums">
                {student.universityRollNumber}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Program &amp; Course</span>
              <span className="font-semibold text-[#101B35] text-right">
                {student.program} · {student.course}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Current Semester</span>
              <span className="font-semibold text-[#2855C7]">{student.currentSemester}</span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Academic Batch &amp; Intake</span>
              <span className="font-semibold text-[#101B35]">
                {student.batch} · {student.intake}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onDownloadSummary}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#101B35] hover:bg-[#1B2C52] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileDown className="h-4 w-4 text-[#35B9E9]" />
            <span>Download Complete Financial Summary (PDF)</span>
          </button>
        </section>
      </div>

      {/* Recent Verified Ledger Activity */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              Recent Verified Transactions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest entries across University Ledger, ECED Course, and Internship fees
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C7] hover:text-[#101B35] cursor-pointer whitespace-nowrap"
          >
            <span>Open Complete History</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F9FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-6">Transaction ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {recentTxns.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-6 font-mono text-xs font-medium text-[#101B35] whitespace-nowrap">
                    {txn.id}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                    {txn.displayDate}
                  </td>
                  <td className="py-3.5 px-4 text-xs sm:text-sm text-[#101B35] max-w-md truncate">
                    {txn.description}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                    {txn.category}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <StatusBadge status={txn.status} />
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono font-semibold text-[#101B35] whitespace-nowrap tabular-nums">
                    {fmt(txn.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

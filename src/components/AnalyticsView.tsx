import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { BennettPayStore } from '../types/finance';
import {
  computeFinancialTotals,
  formatINR,
  groupTransactionsBySemester,
} from '../data/bennettData';
import { StatusBadge } from './StatusBadge';

interface AnalyticsViewProps {
  store: BennettPayStore;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ store }) => {
  const { settings, eced, internship } = store;
  const totals = computeFinancialTotals(store);
  const semesterGroups = groupTransactionsBySemester(store.universityTransactions);

  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  // 1 & 2. Semester-wise payment comparison & cumulative university payment progression
  let running = 0;
  const semesterData = semesterGroups.map((g) => {
    running += g.total;
    return {
      semester: `Sem ${g.semester}`,
      amount: g.total,
      cumulative: running,
      txns: g.transactions.length,
    };
  });

  // 3. ECED Fee Distribution
  const ecedPieData = [
    { name: 'Tuition Fee', value: 84000, color: '#2855C7' },
    { name: 'Examination Charges', value: 6000, color: '#35B9E9' },
  ];

  // 4. Total Payments Recorded by Category (strictly supplied / verified amounts)
  const categoryDistribution = [
    { name: 'University Ledger (Sem 1–5)', value: totals.universityTotal, color: '#101B35' },
    { name: 'ECED Extra Course', value: totals.ecedPaid, color: '#2855C7' },
    { name: 'Internship Fee', value: totals.internshipPaid, color: '#35B9E9' },
  ];

  // 5. Paid vs Pending Comparison (strictly verified figures)
  const paidVsPendingData = [
    {
      category: 'University Ledger',
      paid: totals.universityTotal,
      pending: 0,
    },
    {
      category: 'ECED Course',
      paid: totals.ecedPaid,
      pending: totals.ecedRemaining,
    },
    {
      category: 'Internship Fee',
      paid: totals.internshipPaid,
      pending: 0,
    },
  ];

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Top Financial Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">University Ledger (Sem 1–5)</p>
          <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
            {fmt(totals.universityTotal)}
          </p>
          <p className="text-xs text-emerald-700 font-medium">100% Settled across 12 entries</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">ECED Course Fee (FEEC0007)</p>
          <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
            {fmt(totals.ecedPaid)}
          </p>
          <p className="text-xs text-slate-500">Remaining Balance: {fmt(totals.ecedRemaining)}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Internship Fee (5th Sem)</p>
          <p className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
            {fmt(totals.internshipPaid)}
          </p>
          <p className="text-xs text-slate-500">{internship.paymentDate} · {internship.paymentTime}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Combined Verified Payments</p>
          <p className="font-mono text-2xl font-bold text-[#2855C7] tabular-nums">
            {fmt(totals.combinedRecordedPayments)}
          </p>
          <p className="text-xs text-slate-500">
            Verified Dues: {fmt(totals.verifiedOutstandingBalance)}
          </p>
        </div>
      </section>

      {/* Row 1: Semester-Wise Comparison Bar Chart + Cumulative University Payment History Area Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              1. Semester-Wise University Payment Comparison
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Exact verified totals per semester (Sem 1: ₹3,42,500 · Sem 5: ₹2,83,500)
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={semesterData} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="semester" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  formatter={(value) => [fmt(Number(value ?? 0)), 'Semester Total']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="amount" fill="#2855C7" radius={[6, 6, 0, 0]} maxBarSize={52} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              2. Cumulative University Payment Progression
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Cumulative trajectory reaching {fmt(totals.universityTotal)} by Semester 5
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={semesterData} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="bpCumGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#35B9E9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#35B9E9" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="semester" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  formatter={(value) => [fmt(Number(value ?? 0)), 'Cumulative Recorded']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="cumulative"
                  stroke="#101B35"
                  strokeWidth={2.5}
                  fill="url(#bpCumGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Row 2: ECED Distribution Donut + Total Recorded Payments Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#101B35]">
                3. ECED Fee Distribution ({eced.documentNumber})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tuition {fmt(84000)} (93.3%) · Examination Charges {fmt(6000)} (6.7%)
              </p>
            </div>
            <StatusBadge status={eced.status} />
          </div>

          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ecedPieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {ecedPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => fmt(Number(value ?? 0))} />
                <Legend verticalAlign="bottom" height={32} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              4. Total Payments Recorded by Fee Category
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified distribution totaling {fmt(totals.combinedRecordedPayments)}
            </p>
          </div>

          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {categoryDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => fmt(Number(value ?? 0))} />
                <Legend verticalAlign="bottom" height={32} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Row 3: Paid vs Pending Comparison + Internship Overview Card */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <section className="xl:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35]">
              5. Paid vs. Pending Comparison (Verified Ledgers)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified paid totals vs. remaining dues across all active fee ledgers
            </p>
          </div>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={paidVsPendingData}
                layout="vertical"
                margin={{ top: 8, right: 20, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  width={120}
                  tick={{ fontSize: 12, fill: '#101B35' }}
                />
                <Tooltip
                  formatter={(value) => fmt(Number(value ?? 0))}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Legend />
                <Bar dataKey="paid" name="Paid Amount" fill="#16A34A" radius={[0, 6, 6, 0]} maxBarSize={26} />
                <Bar dataKey="pending" name="Pending Balance" fill="#EA580C" radius={[0, 6, 6, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="xl:col-span-5 flex flex-col">
          {/* Internship Overview */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#101B35]">
                  6. Internship Payment Overview
                </h3>
                <StatusBadge status={internship.status} />
              </div>
              <p className="text-sm font-medium text-slate-700">{internship.subject}</p>
              <p className="text-xs text-slate-500">
                Verified 5th Semester internship registration and payment confirmation.
              </p>
            </div>
            <div className="flex items-baseline justify-between pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                {internship.semester} · {internship.paymentDate} ({internship.paymentTime})
              </span>
              <span className="font-mono text-2xl font-bold text-[#101B35] tabular-nums">
                {fmt(internship.paymentAmount)}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

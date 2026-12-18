import React from 'react';
import { FileDown, Cpu, CheckCircle2, FileText, Calendar } from 'lucide-react';
import { BennettPayStore } from '../types/finance';
import { formatINR } from '../data/bennettData';
import { StatusBadge } from './StatusBadge';

interface ExtraCoursesViewProps {
  store: BennettPayStore;
  onDownloadStatement: () => void;
}

export const ExtraCoursesView: React.FC<ExtraCoursesViewProps> = ({
  store,
  onDownloadStatement,
}) => {
  const { eced, student, settings } = store;
  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Official ECED Fee Statement Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        {/* Statement Header */}
        <div className="bg-[#101B35] text-white px-6 py-6 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2855C7] text-white">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#35B9E9]">
                Extra Course Fee Statement
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-white [text-wrap:balance]">
              {eced.courseName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-mono tabular-nums">
              Document Number: {eced.documentNumber} · Document Date: {eced.documentDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <StatusBadge status={eced.status} size="md" />
            <button
              type="button"
              onClick={onDownloadStatement}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Statement</span>
            </button>
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-6 py-5 sm:px-8 bg-[#F9FAFC] border-b border-slate-100 text-xs">
          <div>
            <p className="text-slate-500">Student Name</p>
            <p className="font-semibold text-[#101B35] mt-0.5">{student.name}</p>
          </div>
          <div>
            <p className="text-slate-500">Enrollment Number</p>
            <p className="font-mono font-semibold text-[#101B35] mt-0.5 tabular-nums">
              {student.enrollmentNumber}
            </p>
          </div>
          <div>
            <p className="text-slate-500 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-slate-400" />
              Document Number
            </p>
            <p className="font-mono font-semibold text-[#101B35] mt-0.5">{eced.documentNumber}</p>
          </div>
          <div>
            <p className="text-slate-500 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Document Date
            </p>
            <p className="font-mono font-semibold text-[#101B35] mt-0.5 tabular-nums">
              {eced.documentDate}
            </p>
          </div>
        </div>

        {/* Detailed Fee Breakdown Table */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-display text-base font-bold text-[#101B35] mb-4">
              Itemized Fee Breakdown
            </h3>
            <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F4F6FA] border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Sr. No.</th>
                    <th className="py-3 px-5">Fee Component</th>
                    <th className="py-3 px-5">Verification</th>
                    <th className="py-3 px-5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {eced.breakdown.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-mono text-xs text-slate-500 tabular-nums">
                        0{idx + 1}
                      </td>
                      <td className="py-3.5 px-5 font-medium text-[#101B35]">{item.label}</td>
                      <td className="py-3.5 px-5">
                        <StatusBadge status="PAID" />
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono font-semibold text-[#101B35] tabular-nums">
                        {fmt(item.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[#F9FAFC] border-t border-slate-200">
                    <td colSpan={3} className="py-3.5 px-5 font-display font-bold text-[#101B35]">
                      Total Amount
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-base font-bold text-[#101B35] tabular-nums">
                      {fmt(eced.totalPayable)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Settlement Totals Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl border border-slate-200/90 bg-[#F9FAFC] p-5">
              <p className="text-xs font-medium text-slate-500">TOTAL PAYABLE</p>
              <p className="font-mono text-2xl font-bold text-[#101B35] mt-1 tabular-nums">
                {fmt(eced.totalPayable)}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
              <p className="text-xs font-medium text-emerald-700">PAID AMOUNT</p>
              <p className="font-mono text-2xl font-bold text-emerald-800 mt-1 tabular-nums">
                {fmt(eced.paidAmount)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/90 bg-[#F9FAFC] p-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">REMAINING AMOUNT</p>
                <p className="font-mono text-2xl font-bold text-[#101B35] mt-1 tabular-nums">
                  {fmt(eced.remainingAmount)}
                </p>
              </div>
              <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

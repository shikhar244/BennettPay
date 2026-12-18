import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Calendar,
  Clock,
  FileDown,
  ShieldCheck,
} from 'lucide-react';
import { BennettPayStore } from '../types/finance';
import { formatINR } from '../data/bennettData';
import { StatusBadge } from './StatusBadge';

interface InternshipFeesViewProps {
  store: BennettPayStore;
  onDownloadReceipt: () => void;
}

export const InternshipFeesView: React.FC<InternshipFeesViewProps> = ({
  store,
  onDownloadReceipt,
}) => {
  const { internship, student, settings } = store;
  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Main Internship Payment Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="bg-[#101B35] text-white px-6 py-6 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2855C7] text-white">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#35B9E9]">
                Internship Fee Confirmation
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-white [text-wrap:balance]">
              {internship.subject}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {internship.semester} · Student: {student.name} ({student.enrollmentNumber})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <StatusBadge status={internship.status} size="md" />
            <button
              type="button"
              onClick={onDownloadReceipt}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Receipt (PDF)</span>
            </button>
          </div>
        </div>

        {/* Highlight Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 border-b border-slate-100">
          <div className="p-6">
            <p className="text-xs font-medium text-slate-500">Payment Amount</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#101B35] mt-1 tabular-nums">
              {fmt(internship.paymentAmount)}
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Payment Date
            </p>
            <p className="font-display text-lg font-bold text-[#101B35] mt-1">
              {internship.paymentDate}
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              Payment Time
            </p>
            <p className="font-mono text-lg font-bold text-[#101B35] mt-1 tabular-nums">
              {internship.paymentTime} IST
            </p>
          </div>
        </div>

        {/* Detailed Confirmation Table */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <span>Payment Confirmed &amp; Settled</span>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden text-sm">
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-[#F9FAFC]">
              <span className="text-slate-500">Internship Subject</span>
              <span className="font-semibold text-[#101B35] text-right">{internship.subject}</span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Semester</span>
              <span className="font-semibold text-[#101B35]">{internship.semester}</span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-[#F9FAFC]">
              <span className="text-slate-500">Transaction Reference</span>
              <span className="font-mono font-medium text-[#101B35]">{internship.id}</span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Document Number</span>
              <span className="font-mono font-medium text-slate-600">
                {internship.documentNumber}
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-[#F9FAFC]">
              <span className="text-slate-500">Amount Paid</span>
              <span className="font-mono font-bold text-[#101B35] tabular-nums">
                {fmt(internship.paymentAmount)}
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-slate-500">Payment Timestamp</span>
              <span className="font-mono text-[#101B35] tabular-nums">
                {internship.paymentDate} · {internship.paymentTime}
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-[#F9FAFC]">
              <span className="text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#2855C7]" />
                Payment Status
              </span>
              <StatusBadge status={internship.status} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

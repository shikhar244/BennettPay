import React from 'react';
import {
  GraduationCap,
  IdCard,
  Calendar,
  BookOpen,
  CheckCircle2,
  FileDown,
} from 'lucide-react';
import { BennettPayStore } from '../types/finance';
import { computeFinancialTotals, formatINR } from '../data/bennettData';
import { StatusBadge } from './StatusBadge';
import { StudentAvatar } from './StudentAvatar';

interface ProfileViewProps {
  store: BennettPayStore;
  onDownloadSummary: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ store, onDownloadSummary }) => {
  const { student, settings } = store;
  const totals = computeFinancialTotals(store);

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Main Student Profile Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="bg-[#101B35] px-6 py-7 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-5">
            <StudentAvatar
              name={student.name}
              initials={student.initials}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl ring-2 ring-[#35B9E9]/40"
              textClassName="text-2xl sm:text-3xl"
            />
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#35B9E9] tracking-wide">
                Verified Student Record
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                {student.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {student.programCode} · {student.currentSemester} · {student.batch}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onDownloadSummary}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileDown className="h-4 w-4 text-[#35B9E9]" />
            <span>Download Financial Summary</span>
          </button>
        </div>

        {/* Structured Academic Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-1 pb-4 border-b border-slate-100 md:border-b-0 md:pb-0">
            <p className="text-xs font-medium text-slate-500">Full Name</p>
            <p className="font-display text-base font-semibold text-[#101B35]">{student.name}</p>
          </div>

          <div className="space-y-1 pb-4 border-b border-slate-100 md:border-b-0 md:pb-0">
            <p className="text-xs font-medium text-slate-500">Enrollment Number</p>
            <p className="font-mono text-base font-semibold text-[#101B35] tabular-nums">
              {student.enrollmentNumber}
            </p>
          </div>

          <div className="space-y-1 pb-4 border-b border-slate-100 md:border-b-0 md:pb-0">
            <p className="text-xs font-medium text-slate-500">University Roll Number</p>
            <p className="font-mono text-base font-semibold text-[#101B35] tabular-nums">
              {student.universityRollNumber}
            </p>
          </div>

          <div className="space-y-1 pb-4 border-b border-slate-100 md:border-b-0 md:pb-0">
            <p className="text-xs font-medium text-slate-500">Course</p>
            <p className="text-sm font-semibold text-[#101B35]">{student.course}</p>
          </div>

          <div className="space-y-1 pb-4 border-b border-slate-100 md:border-b-0 md:pb-0">
            <p className="text-xs font-medium text-slate-500">Program &amp; Code</p>
            <p className="text-sm font-semibold text-[#101B35]">
              {student.program} ({student.programCode})
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">Current Semester</p>
            <p className="text-sm font-semibold text-[#2855C7]">{student.currentSemester}</p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500">Academic Batch</p>
            <p className="font-mono text-sm font-semibold text-[#101B35]">{student.batch}</p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500">Intake</p>
            <p className="text-sm font-semibold text-[#101B35]">{student.intake}</p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500">University Email</p>
            <p className="font-mono text-sm font-medium text-[#101B35] truncate">{student.email}</p>
          </div>
        </div>
      </section>

      {/* Academic & Ledger Standing Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#101B35]">
              Academic Registration Details
            </h3>
            <GraduationCap className="h-5 w-5 text-[#2855C7]" aria-hidden="true" />
          </div>

          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 flex items-center gap-2">
                <IdCard className="h-4 w-4 text-slate-400" />
                Institution
              </span>
              <span className="font-semibold text-[#101B35]">Bennett University</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-slate-400" />
                School / Discipline
              </span>
              <span className="font-semibold text-[#101B35] text-right">
                Electronics &amp; Communications Engineering
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                Enrolled Term Span
              </span>
              <span className="font-semibold text-[#101B35]">Semester 1 – Semester 5</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Ledger Standing
              </span>
              <StatusBadge status="PAID" />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#101B35]">
              Financial Account Snapshot
            </h3>
            <span className="text-xs font-medium text-slate-500">All Verified Ledgers</span>
          </div>

          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex items-center justify-between">
              <span className="text-slate-600">Recorded University Payments</span>
              <span className="font-mono font-semibold text-[#101B35] tabular-nums">
                {formatINR(totals.universityTotal, settings.currencyDisplay)}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <span className="text-slate-600">ECED Extra Course (Doc {store.eced.documentNumber})</span>
              <span className="font-mono font-semibold text-[#101B35] tabular-nums">
                {formatINR(totals.ecedPaid, settings.currencyDisplay)}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <span className="text-slate-600">Internship Fee (5th Semester)</span>
              <span className="font-mono font-semibold text-[#101B35] tabular-nums">
                {formatINR(totals.internshipPaid, settings.currencyDisplay)}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <span className="text-slate-600">Combined Verified Payments</span>
              <span className="font-mono font-bold text-[#2855C7] tabular-nums">
                {formatINR(totals.combinedRecordedPayments, settings.currencyDisplay)}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

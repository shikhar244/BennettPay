import React, { useState } from 'react';
import {
  FileText,
  FileDown,
  Eye,
  Landmark,
  Briefcase,
  Cpu,
  Layers,
  X,
} from 'lucide-react';
import { BennettPayStore } from '../types/finance';
import {
  computeFinancialTotals,
  formatINR,
  groupTransactionsBySemester,
} from '../data/bennettData';
import { StatementType } from '../utils/pdfGenerator';
import { StatusBadge } from './StatusBadge';

interface FeeStatementsViewProps {
  store: BennettPayStore;
  onDownloadStatement: (type: StatementType) => void;
}

interface StatementCardMeta {
  type: StatementType;
  title: string;
  subtitle: string;
  docRef: string;
  amountText: string;
  status: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const FeeStatementsView: React.FC<FeeStatementsViewProps> = ({
  store,
  onDownloadStatement,
}) => {
  const { settings, eced, internship, student } = store;
  const totals = computeFinancialTotals(store);
  const semesterGroups = groupTransactionsBySemester(store.universityTransactions);
  const fmt = (val: number) => formatINR(val, settings.currencyDisplay);

  const [previewType, setPreviewType] = useState<StatementType | null>(null);

  const cards: StatementCardMeta[] = [
    {
      type: 'university',
      title: 'University Fee Statement',
      subtitle: 'Complete Semester 1–5 recorded university payment ledger (12 entries)',
      docRef: 'BP-UNIV-2026',
      amountText: fmt(totals.universityTotal),
      status: 'PAID',
      icon: Landmark,
    },
    {
      type: 'eced',
      title: 'ECED Course Fee Statement',
      subtitle: `${eced.courseName} · Document Date ${eced.documentDate}`,
      docRef: eced.documentNumber,
      amountText: fmt(eced.paidAmount),
      status: eced.status,
      icon: Cpu,
    },
    {
      type: 'internship',
      title: 'Internship Fee Receipt',
      subtitle: `${internship.subject} · ${internship.semester} · ${internship.paymentDate}`,
      docRef: internship.id,
      amountText: fmt(internship.paymentAmount),
      status: internship.status,
      icon: Briefcase,
    },
    {
      type: 'summary',
      title: 'Complete Financial Summary',
      subtitle: 'Consolidated multi-ledger statement across University, ECED & Internship fees',
      docRef: 'BP-SUMMARY-2026',
      amountText: fmt(totals.combinedRecordedPayments),
      status: 'PAID',
      icon: Layers,
    },
  ];

  const activePreviewCard = cards.find((c) => c.type === previewType) ?? null;

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Intro Banner */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#101B35]">
            Downloadable PDF Statements &amp; Receipts
          </h2>
          <p className="text-sm text-slate-600">
            Generate official BennettPay PDF documents with student profile details, transaction
            dates, amounts, and verification statuses.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onDownloadStatement('summary')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#101B35] hover:bg-[#1B2C52] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          <FileDown className="h-4 w-4 text-[#35B9E9]" />
          <span>Download Complete Summary</span>
        </button>
      </section>

      {/* Five Statement Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.type}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-5 hover:border-[#2855C7]/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F6FA] text-[#2855C7] border border-slate-200/70">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-[#101B35]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{card.subtitle}</p>
                  </div>
                </div>
                <StatusBadge status={card.status} />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500">Document Ref: </span>
                  <span className="font-mono font-semibold text-[#101B35]">{card.docRef}</span>
                </div>
                <div className="font-mono text-sm font-bold text-[#101B35] tabular-nums">
                  {card.amountText}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewType(card.type)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#101B35] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDownloadStatement(card.type)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Statement Preview Modal */}
      {previewType && activePreviewCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="statement-preview-title"
        >
          <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            {/* Modal Top Band */}
            <div className="bg-[#101B35] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-[#35B9E9]" />
                <div>
                  <h3 id="statement-preview-title" className="font-display text-base font-bold">
                    {activePreviewCard.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-mono">
                    Ref: {activePreviewCard.docRef} · Generated{' '}
                    {new Date().toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewType(null)}
                aria-label="Close preview"
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
              <div className="rounded-xl bg-[#F4F6FA] p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <p className="text-slate-500">Student Name</p>
                  <p className="font-semibold text-[#101B35]">{student.name}</p>
                </div>
                <div>
                  <p className="text-slate-500">Enrollment No.</p>
                  <p className="font-mono font-semibold text-[#101B35]">{student.enrollmentNumber}</p>
                </div>
                <div>
                  <p className="text-slate-500">Program</p>
                  <p className="font-semibold text-[#101B35]">{student.programCode}</p>
                </div>
              </div>

              {previewType === 'university' && (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                  {semesterGroups.map((g) => (
                    <div key={g.semester} className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-[#101B35]">{g.label}</p>
                        <p className="text-slate-500">{g.transactions.length} recorded entries</p>
                      </div>
                      <span className="font-mono font-bold text-[#101B35] tabular-nums">
                        {fmt(g.total)}
                      </span>
                    </div>
                  ))}
                  <div className="px-4 py-3.5 bg-[#F9FAFC] flex items-center justify-between font-bold text-[#2855C7]">
                    <span>Total University Payments</span>
                    <span className="font-mono tabular-nums">{fmt(totals.universityTotal)}</span>
                  </div>
                </div>
              )}

              {previewType === 'eced' && (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <div className="px-4 py-3 flex justify-between">
                    <span className="text-slate-600">Course</span>
                    <span className="font-semibold text-[#101B35] text-right">{eced.courseName}</span>
                  </div>
                  {eced.breakdown.map((b) => (
                    <div key={b.id} className="px-4 py-3 flex justify-between">
                      <span className="text-slate-600">{b.label}</span>
                      <span className="font-mono font-semibold text-[#101B35] tabular-nums">
                        {fmt(b.amount)}
                      </span>
                    </div>
                  ))}
                  <div className="px-4 py-3 bg-[#F9FAFC] flex justify-between font-bold">
                    <span>Paid / Remaining</span>
                    <span className="font-mono text-emerald-700 tabular-nums">
                      {fmt(eced.paidAmount)} / {fmt(eced.remainingAmount)} ({eced.status})
                    </span>
                  </div>
                </div>
              )}

              {previewType === 'internship' && (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <div className="px-4 py-3 flex justify-between">
                    <span className="text-slate-600">Internship Subject</span>
                    <span className="font-semibold text-[#101B35]">{internship.subject}</span>
                  </div>
                  <div className="px-4 py-3 flex justify-between">
                    <span className="text-slate-600">Semester</span>
                    <span className="font-semibold text-[#101B35]">{internship.semester}</span>
                  </div>
                  <div className="px-4 py-3 flex justify-between">
                    <span className="text-slate-600">Date &amp; Time</span>
                    <span className="font-mono text-[#101B35]">
                      {internship.paymentDate} · {internship.paymentTime}
                    </span>
                  </div>
                  <div className="px-4 py-3 bg-[#F9FAFC] flex justify-between font-bold">
                    <span>Amount Paid</span>
                    <span className="font-mono text-emerald-700 tabular-nums">
                      {fmt(internship.paymentAmount)} ({internship.status})
                    </span>
                  </div>
                </div>
              )}

              {previewType === 'summary' && (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <div className="px-4 py-3 flex justify-between">
                    <span>University Ledger (Semesters 1–5)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {fmt(totals.universityTotal)}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex justify-between">
                    <span>ECED Extra Course ({eced.documentNumber})</span>
                    <span className="font-mono font-semibold tabular-nums">{fmt(totals.ecedPaid)}</span>
                  </div>
                  <div className="px-4 py-3 flex justify-between">
                    <span>Internship Fee ({internship.semester})</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {fmt(totals.internshipPaid)}
                    </span>
                  </div>
                  <div className="px-4 py-3.5 bg-[#F9FAFC] flex justify-between font-bold text-[#101B35]">
                    <span>Combined Recorded Payments</span>
                    <span className="font-mono text-[#2855C7] tabular-nums">
                      {fmt(totals.combinedRecordedPayments)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 bg-[#F9FAFC] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewType(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onDownloadStatement(previewType);
                  setPreviewType(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] text-xs font-semibold text-white cursor-pointer"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Official PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

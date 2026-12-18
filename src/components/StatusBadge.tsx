import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react';
import { PaymentStatus } from '../types/finance';

interface StatusBadgeProps {
  status: PaymentStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  const normalized = status.toUpperCase();

  let styles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let Icon = CheckCircle2;

  if (normalized === 'PENDING' || normalized === 'AWAITING VERIFICATION' || normalized === 'AWAITING FEE DETAILS') {
    styles = 'bg-orange-50 text-orange-700 border-orange-200';
    Icon = Clock;
  } else if (normalized === 'PARTIALLY PAID') {
    styles = 'bg-amber-50 text-amber-700 border-amber-200';
    Icon = AlertCircle;
  } else if (normalized === 'FAILED') {
    styles = 'bg-red-50 text-red-700 border-red-200';
    Icon = XCircle;
  }

  const paddingClass = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-semibold tracking-wide whitespace-nowrap shrink-0 ${paddingClass} ${styles}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{normalized}</span>
    </span>
  );
};

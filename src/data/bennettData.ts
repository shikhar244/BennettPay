import {
  BennettPayStore,
  PortalNotification,
  SemesterGroup,
  StudentProfile,
  UnifiedTransaction,
  UniversityTransaction,
} from '../types/finance';

export const STORAGE_KEY = 'bennettpay_portal_state_v2';
export const AUTH_STORAGE_KEY = 'bennettpay_auth_session_v2';

export const DEMO_CREDENTIALS = {
  email: 'e24eceu0005@bennett.edu.in',
  password: 'Shikhar@230306',
};

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: 'SHIKHAR CHAUHAN',
  initials: 'SC',
  enrollmentNumber: 'E24ECEU0005',
  universityRollNumber: 'BU24BTECEN1000173',
  course: 'ELECTRONICS AND COMMUNICATIONS',
  program: 'B.TECH',
  programCode: 'B.TECH - ECE',
  batch: 'AY 2024-25',
  intake: 'JULY',
  currentSemester: 'SEMESTER 5',
  email: 'e24eceu0005@bennett.edu.in',
};

export const INITIAL_UNIVERSITY_TRANSACTIONS: UniversityTransaction[] = [
  // SEMESTER 1 — Total: ₹3,42,500
  {
    id: 'TXN-BU-S1-01',
    documentNumber: 'N/A',
    semester: 1,
    semesterLabel: 'Semester 1',
    dateISO: '2024-05-16',
    displayDate: '16 May 2024',
    description: 'Semester 1 University Payment — Installment 1 (Registration & Academic Fee)',
    amount: 50000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S1-02',
    documentNumber: 'N/A',
    semester: 1,
    semesterLabel: 'Semester 1',
    dateISO: '2024-05-20',
    displayDate: '20 May 2024',
    description: 'Semester 1 University Payment — Installment 2 (Admission Deposit)',
    amount: 30000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S1-03',
    documentNumber: 'N/A',
    semester: 1,
    semesterLabel: 'Semester 1',
    dateISO: '2024-05-20',
    displayDate: '20 May 2024',
    description: 'Semester 1 University Payment — Installment 3 (Academic Ledger Allocation)',
    amount: 50000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S1-04',
    documentNumber: 'N/A',
    semester: 1,
    semesterLabel: 'Semester 1',
    dateISO: '2024-07-15',
    displayDate: '15 July 2024',
    description: 'Semester 1 University Payment — Balance Settlement',
    amount: 212500,
    status: 'PAID',
  },

  // SEMESTER 2 — Total: ₹2,66,000
  {
    id: 'TXN-BU-S2-01',
    documentNumber: 'N/A',
    semester: 2,
    semesterLabel: 'Semester 2',
    dateISO: '2024-12-30',
    displayDate: '30 December 2024',
    description: 'Semester 2 University Payment — Assessment & Registration Component',
    amount: 6000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S2-02',
    documentNumber: 'N/A',
    semester: 2,
    semesterLabel: 'Semester 2',
    dateISO: '2024-12-30',
    displayDate: '30 December 2024',
    description: 'Semester 2 University Payment — Primary Semester Ledger',
    amount: 260000,
    status: 'PAID',
  },

  // SEMESTER 3 — Total: ₹2,76,000
  {
    id: 'TXN-BU-S3-01',
    documentNumber: 'N/A',
    semester: 3,
    semesterLabel: 'Semester 3',
    dateISO: '2025-07-14',
    displayDate: '14 July 2025',
    description: 'Semester 3 University Payment — Academic Ledger Adjustment',
    amount: 1000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S3-02',
    documentNumber: 'N/A',
    semester: 3,
    semesterLabel: 'Semester 3',
    dateISO: '2025-07-14',
    displayDate: '14 July 2025',
    description: 'Semester 3 University Payment — Primary Semester Ledger',
    amount: 275000,
    status: 'PAID',
  },

  // SEMESTER 4 — Total: ₹2,76,000
  {
    id: 'TXN-BU-S4-01',
    documentNumber: 'N/A',
    semester: 4,
    semesterLabel: 'Semester 4',
    dateISO: '2025-12-22',
    displayDate: '22 December 2025',
    description: 'Semester 4 University Payment — Assessment & Academic Component',
    amount: 6000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S4-02',
    documentNumber: 'N/A',
    semester: 4,
    semesterLabel: 'Semester 4',
    dateISO: '2025-12-24',
    displayDate: '24 December 2025',
    description: 'Semester 4 University Payment — Primary Semester Ledger',
    amount: 270000,
    status: 'PAID',
  },

  // SEMESTER 5 — Total: ₹2,83,500
  {
    id: 'TXN-BU-S5-01',
    documentNumber: 'N/A',
    semester: 5,
    semesterLabel: 'Semester 5',
    dateISO: '2026-07-09',
    displayDate: '9 July 2026',
    description: 'Semester 5 University Payment — Academic Registration Component',
    amount: 5000,
    status: 'PAID',
  },
  {
    id: 'TXN-BU-S5-02',
    documentNumber: 'N/A',
    semester: 5,
    semesterLabel: 'Semester 5',
    dateISO: '2026-07-10',
    displayDate: '10 July 2026',
    description: 'Semester 5 University Payment — Primary Semester Ledger',
    amount: 278500,
    status: 'PAID',
  },
];

export const INITIAL_ECED_RECORD = {
  courseName: 'ECED – ELECTRONICS CIRCUIT ENGINEERING OF DESIGN',
  courseCode: 'ECED',
  documentNumber: 'FEEC0007',
  documentDate: '02-09-2026',
  documentDateISO: '2026-09-02',
  breakdown: [
    { id: 'eced-tuition', label: 'Tuition Fee', amount: 84000 },
    { id: 'eced-exam', label: 'Examination Charges', amount: 6000 },
  ],
  totalPayable: 90000,
  paidAmount: 90000,
  remainingAmount: 0,
  status: 'FULLY PAID' as const,
};

export const INITIAL_INTERNSHIP_RECORD = {
  id: 'TXN-INT-2026-01',
  documentNumber: 'N/A',
  subject: 'INTEGRATION CIRCUIT AND DESIGNING',
  semester: '5th Semester',
  semesterNumber: 5,
  paymentAmount: 45000,
  paymentDate: '08 December 2026',
  paymentDateISO: '2026-12-08',
  paymentTime: '14:42',
  status: 'PAID' as const,
};

export const INITIAL_NOTIFICATIONS: PortalNotification[] = [
  {
    id: 'notif-sem5',
    title: 'Semester 5 payment recorded.',
    message:
      'University ledger payments totaling ₹2,83,500 for Semester 5 (09 July 2026 & 10 July 2026) have been recorded and marked PAID.',
    kind: 'success',
    timestamp: '10 July 2026 · 16:15',
    read: false,
    targetPage: 'tuition',
  },
  {
    id: 'notif-eced-paid',
    title: 'ECED course fee fully paid.',
    message:
      'Fee statement FEEC0007 for ECED – Electronics Circuit Engineering of Design (₹90,000) is verified as FULLY PAID.',
    kind: 'success',
    timestamp: '02 Sep 2026 · 11:30',
    read: false,
    targetPage: 'eced',
  },
  {
    id: 'notif-internship',
    title: 'Internship payment recorded.',
    message:
      'Payment of ₹45,000 for Integration Circuit and Designing (5th Semester) was recorded on 08 December 2026 at 14:42.',
    kind: 'success',
    timestamp: '08 Dec 2026 · 14:42',
    read: false,
    targetPage: 'internship',
  },
  {
    id: 'notif-eced-zero',
    title: 'No outstanding ECED balance.',
    message:
      'Your ECED Extra Course statement reflects ₹0 remaining balance across Tuition Fee (₹84,000) and Examination Charges (₹6,000).',
    kind: 'info',
    timestamp: '02 Sep 2026 · 11:32',
    read: true,
    targetPage: 'eced',
  },
];

export const INITIAL_PORTAL_STORE: BennettPayStore = {
  student: INITIAL_STUDENT_PROFILE,
  universityTransactions: INITIAL_UNIVERSITY_TRANSACTIONS,
  eced: INITIAL_ECED_RECORD,
  internship: INITIAL_INTERNSHIP_RECORD,
  notifications: INITIAL_NOTIFICATIONS,
  settings: {
    compactTables: false,
    currencyDisplay: 'INR_SYMBOL',
    emailReceipts: true,
    paymentReminders: true,
  },
};

export function loadPortalStore(): BennettPayStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(INITIAL_PORTAL_STORE);
    const parsed = JSON.parse(raw) as Partial<BennettPayStore>;
    return {
      student: parsed.student ?? INITIAL_STUDENT_PROFILE,
      universityTransactions:
        Array.isArray(parsed.universityTransactions) && parsed.universityTransactions.length > 0
          ? parsed.universityTransactions
          : INITIAL_UNIVERSITY_TRANSACTIONS,
      eced: parsed.eced ?? INITIAL_ECED_RECORD,
      internship: parsed.internship ?? INITIAL_INTERNSHIP_RECORD,
      notifications:
        Array.isArray(parsed.notifications) && parsed.notifications.length > 0
          ? parsed.notifications
          : INITIAL_NOTIFICATIONS,
      settings: parsed.settings ?? INITIAL_PORTAL_STORE.settings,
    };
  } catch {
    return structuredClone(INITIAL_PORTAL_STORE);
  }
}

export function savePortalStore(store: BennettPayStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function formatINR(
  amount: number,
  currencyDisplay: 'INR_SYMBOL' | 'INR_CODE' = 'INR_SYMBOL',
): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return currencyDisplay === 'INR_CODE' ? `INR ${formatted}` : `₹${formatted}`;
}

export function formatINRForPDF(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `INR ${formatted}`;
}

const SEMESTER_TERMS: Record<number, string> = {
  1: 'July – December 2024',
  2: 'January – May 2025',
  3: 'July – December 2025',
  4: 'January – May 2026',
  5: 'July – December 2026',
};

export function groupTransactionsBySemester(
  transactions: UniversityTransaction[],
): SemesterGroup[] {
  const semesters = [1, 2, 3, 4, 5];
  return semesters.map((sem) => {
    const items = transactions
      .filter((t) => t.semester === sem)
      .sort((a, b) => a.dateISO.localeCompare(b.dateISO));
    const total = items.reduce((sum, item) => sum + item.amount, 0);
    return {
      semester: sem,
      label: `Semester ${sem}`,
      academicTerm: SEMESTER_TERMS[sem] ?? `Semester ${sem}`,
      status: items.length > 0 ? 'PAID' : 'PENDING',
      transactions: items,
      total,
    };
  });
}

export function buildUnifiedTransactions(store: BennettPayStore): UnifiedTransaction[] {
  const list: UnifiedTransaction[] = store.universityTransactions.map((t) => ({
    id: t.id,
    documentNumber: t.documentNumber || 'N/A',
    semester: t.semesterLabel,
    semesterNumber: t.semester,
    dateISO: t.dateISO,
    displayDate: t.displayDate,
    description: t.description,
    amount: t.amount,
    category: 'University Ledger',
    status: t.status,
  }));

  list.push({
    id: 'TXN-ECED-FEEC0007',
    documentNumber: store.eced.documentNumber,
    semester: 'Semester 5',
    semesterNumber: 5,
    dateISO: store.eced.documentDateISO,
    displayDate: '02 September 2026',
    description: `${store.eced.courseName} (Tuition ₹84,000 + Exam ₹6,000)`,
    amount: store.eced.paidAmount,
    category: 'ECED Extra Course',
    status: store.eced.status,
  });

  list.push({
    id: store.internship.id,
    documentNumber: store.internship.documentNumber || 'N/A',
    semester: 'Semester 5',
    semesterNumber: store.internship.semesterNumber,
    dateISO: store.internship.paymentDateISO,
    displayDate: `${store.internship.paymentDate} (${store.internship.paymentTime})`,
    description: `Internship Fee — ${store.internship.subject}`,
    amount: store.internship.paymentAmount,
    category: 'Internship Fee',
    status: store.internship.status,
  });

  return list;
}

export function computeFinancialTotals(store: BennettPayStore) {
  const universityTotal = store.universityTransactions.reduce((acc, t) => acc + t.amount, 0);
  const ecedPaid = store.eced.paidAmount;
  const ecedRemaining = store.eced.remainingAmount;
  const internshipPaid = store.internship.paymentAmount;

  const combinedRecordedPayments = universityTotal + ecedPaid + internshipPaid;
  const verifiedOutstandingBalance = ecedRemaining;

  return {
    universityTotal,
    ecedPaid,
    ecedRemaining,
    internshipPaid,
    combinedRecordedPayments,
    verifiedOutstandingBalance,
  };
}

export type NavPage =
  | 'dashboard'
  | 'profile'
  | 'tuition'
  | 'internship'
  | 'eced'
  | 'history'
  | 'statements'
  | 'analytics'
  | 'notifications'
  | 'settings';

export type PaymentStatus =
  | 'PAID'
  | 'FULLY PAID'
  | 'PENDING'
  | 'PARTIALLY PAID'
  | 'FAILED';

export type TransactionCategory =
  | 'University Ledger'
  | 'ECED Extra Course'
  | 'Internship Fee';

export interface StudentProfile {
  name: string;
  initials: string;
  enrollmentNumber: string;
  universityRollNumber: string;
  course: string;
  program: string;
  programCode: string;
  batch: string;
  intake: string;
  currentSemester: string;
  email: string;
}

export interface UniversityTransaction {
  id: string;
  documentNumber: string;
  semester: number;
  semesterLabel: string;
  dateISO: string;
  displayDate: string;
  description: string;
  amount: number;
  status: PaymentStatus;
}

export interface SemesterGroup {
  semester: number;
  label: string;
  academicTerm: string;
  status: PaymentStatus;
  transactions: UniversityTransaction[];
  total: number;
}

export interface EcedFeeItem {
  id: string;
  label: string;
  amount: number;
}

export interface EcedFeeRecord {
  courseName: string;
  courseCode: string;
  documentNumber: string;
  documentDate: string;
  documentDateISO: string;
  breakdown: EcedFeeItem[];
  totalPayable: number;
  paidAmount: number;
  remainingAmount: number;
  status: PaymentStatus;
}

export interface InternshipFeeRecord {
  id: string;
  documentNumber: string;
  subject: string;
  semester: string;
  semesterNumber: number;
  paymentAmount: number;
  paymentDate: string;
  paymentDateISO: string;
  paymentTime: string;
  status: PaymentStatus;
}

export interface UnifiedTransaction {
  id: string;
  documentNumber: string;
  semester: string;
  semesterNumber: number;
  dateISO: string;
  displayDate: string;
  description: string;
  amount: number;
  category: TransactionCategory;
  status: PaymentStatus;
}

export type NotificationKind = 'success' | 'pending' | 'info';

export interface PortalNotification {
  id: string;
  title: string;
  message: string;
  kind: NotificationKind;
  timestamp: string;
  read: boolean;
  targetPage: NavPage;
}

export interface PortalSettings {
  compactTables: boolean;
  currencyDisplay: 'INR_SYMBOL' | 'INR_CODE';
  emailReceipts: boolean;
  paymentReminders: boolean;
}

export interface AuthSession {
  isAuthenticated: boolean;
  email: string;
  rememberMe: boolean;
  lastLoginAt: string;
}

export interface BennettPayStore {
  student: StudentProfile;
  universityTransactions: UniversityTransaction[];
  eced: EcedFeeRecord;
  internship: InternshipFeeRecord;
  notifications: PortalNotification[];
  settings: PortalSettings;
}

import { useEffect, useMemo, useState } from 'react';
import {
  Menu,
  Bell,
  FileDown,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  AUTH_STORAGE_KEY,
  loadPortalStore,
  savePortalStore,
} from './data/bennettData';
import {
  AuthSession,
  BennettPayStore,
  NavPage,
  PortalSettings,
  UnifiedTransaction,
} from './types/finance';
import {
  generateSingleTransactionPDF,
  generateStatementPDF,
  StatementType,
} from './utils/pdfGenerator';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ProfileView } from './components/ProfileView';
import { TuitionFeesView } from './components/TuitionFeesView';
import { InternshipFeesView } from './components/InternshipFeesView';
import { ExtraCoursesView } from './components/ExtraCoursesView';
import { PaymentHistoryView } from './components/PaymentHistoryView';
import { FeeStatementsView } from './components/FeeStatementsView';
import { AnalyticsView } from './components/AnalyticsView';
import { NotificationsView } from './components/NotificationsView';
import { SettingsView } from './components/SettingsView';
import { StudentAvatar } from './components/StudentAvatar';

const PAGE_TITLES: Record<NavPage, { title: string; breadcrumb: string }> = {
  dashboard: { title: 'Dashboard', breadcrumb: 'BennettPay / Overview' },
  profile: { title: 'My Profile', breadcrumb: 'BennettPay / Student Profile' },
  tuition: { title: 'Tuition Fees', breadcrumb: 'BennettPay / University Ledger' },
  internship: { title: 'Internship Fees', breadcrumb: 'BennettPay / Internship Fee' },
  eced: { title: 'Extra Courses', breadcrumb: 'BennettPay / ECED Statement' },
  history: { title: 'Payment History', breadcrumb: 'BennettPay / Complete Ledger' },
  statements: { title: 'Fee Statements', breadcrumb: 'BennettPay / PDF Statements' },
  analytics: { title: 'Analytics', breadcrumb: 'BennettPay / Financial Analytics' },
  notifications: { title: 'Notifications', breadcrumb: 'BennettPay / Alerts' },
  settings: { title: 'Settings', breadcrumb: 'BennettPay / Display Preferences' },
};

function loadInitialAuth(): AuthSession {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return {
        isAuthenticated: false,
        email: '',
        rememberMe: true,
        lastLoginAt: '',
      };
    }
    const parsed = JSON.parse(raw) as AuthSession;
    return parsed.isAuthenticated
      ? parsed
      : { isAuthenticated: false, email: '', rememberMe: true, lastLoginAt: '' };
  } catch {
    return { isAuthenticated: false, email: '', rememberMe: true, lastLoginAt: '' };
  }
}

export default function App() {
  const [auth, setAuth] = useState<AuthSession>(() => loadInitialAuth());
  const [store, setStore] = useState<BennettPayStore>(() => loadPortalStore());
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    savePortalStore(store);
  }, [store]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleLogin = (email: string, rememberMe: boolean) => {
    const nextAuth: AuthSession = {
      isAuthenticated: true,
      email,
      rememberMe,
      lastLoginAt: new Date().toISOString(),
    };
    setAuth(nextAuth);
    setActivePage('dashboard');
    if (rememberMe) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, email: '', rememberMe: false, lastLoginAt: '' });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const handleDownloadStatement = (type: StatementType) => {
    const filename = generateStatementPDF(type, store);
    if (store.settings.emailReceipts) {
      showToast(`Downloaded ${filename}`);
    }
  };

  const handleDownloadRowReceipt = (txn: UnifiedTransaction) => {
    const filename = generateSingleTransactionPDF(txn, store);
    if (store.settings.emailReceipts) {
      showToast(`Downloaded ${filename}`);
    }
  };

  const handleToggleNotifRead = (id: string) => {
    setStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n,
      ),
    }));
  };

  const handleMarkAllNotifsRead = () => {
    setStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('All notifications marked as read.');
  };

  const handleUpdateSettings = (nextSettings: PortalSettings) => {
    setStore((prev) => ({ ...prev, settings: nextSettings }));
    showToast('Portal preferences saved.');
  };

  const unreadCount = useMemo(
    () => store.notifications.filter((n) => !n.read).length,
    [store.notifications],
  );

  if (!auth.isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const pageMeta = PAGE_TITLES[activePage];

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-[#101B35] flex">
      {/* Left Collapsible Navigation Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        unreadCount={unreadCount}
      />

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb/Title Left — Primary Action Right */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1 rounded-xl text-[#101B35] hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-500 truncate">
                {pageMeta.breadcrumb}
              </p>
              <h1 className="font-display text-base sm:text-lg font-bold text-[#101B35] truncate">
                {pageMeta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActivePage('notifications')}
              aria-label={`Notifications (${unreadCount} unread)`}
              className="relative p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#101B35] transition-colors cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-md bg-[#2855C7] px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownloadStatement('summary')}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Export Summary</span>
            </button>

            <button
              type="button"
              onClick={() => setActivePage('profile')}
              title="View Student Profile"
              className="rounded-xl ring-1 ring-slate-200 hover:ring-[#2855C7] transition-all cursor-pointer shrink-0 overflow-hidden"
            >
              <StudentAvatar
                name={store.student.name}
                initials={store.student.initials}
                className="h-9 w-9 rounded-xl"
              />
            </button>
          </div>
        </header>

        {/* Active Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1380px] w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardView
              store={store}
              onNavigate={setActivePage}
              onDownloadSummary={() => handleDownloadStatement('summary')}
            />
          )}
          {activePage === 'profile' && (
            <ProfileView
              store={store}
              onDownloadSummary={() => handleDownloadStatement('summary')}
            />
          )}
          {activePage === 'tuition' && (
            <TuitionFeesView
              store={store}
              onDownloadStatement={() => handleDownloadStatement('university')}
            />
          )}
          {activePage === 'internship' && (
            <InternshipFeesView
              store={store}
              onDownloadReceipt={() => handleDownloadStatement('internship')}
            />
          )}
          {activePage === 'eced' && (
            <ExtraCoursesView
              store={store}
              onDownloadStatement={() => handleDownloadStatement('eced')}
            />
          )}
          {activePage === 'history' && (
            <PaymentHistoryView
              store={store}
              onDownloadRowReceipt={handleDownloadRowReceipt}
              onDownloadSummary={() => handleDownloadStatement('summary')}
            />
          )}
          {activePage === 'statements' && (
            <FeeStatementsView
              store={store}
              onDownloadStatement={handleDownloadStatement}
            />
          )}
          {activePage === 'analytics' && <AnalyticsView store={store} />}
          {activePage === 'notifications' && (
            <NotificationsView
              notifications={store.notifications}
              onToggleRead={handleToggleNotifRead}
              onMarkAllRead={handleMarkAllNotifsRead}
              onNavigate={setActivePage}
            />
          )}
          {activePage === 'settings' && (
            <SettingsView
              store={store}
              onUpdateSettings={handleUpdateSettings}
            />
          )}
        </main>

        {/* Quiet Footer */}
        <footer className="px-6 lg:px-8 py-4 border-t border-slate-200/70 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-[1380px] w-full mx-auto">
          <span>
            <strong className="font-display text-[#101B35]">BennettPay</strong> · Move with Times ·
            Your University. Your Payments. One Dashboard.
          </span>
          <span>
            Student Ledger: {store.student.enrollmentNumber} · {store.student.programCode}
          </span>
        </footer>
      </div>

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl bg-[#101B35] text-white px-4 py-3 text-xs font-medium shadow-lg border border-white/10"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  KeyRound,
  X,
  CheckCircle2,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DEMO_CREDENTIALS } from '../data/bennettData';

interface LoginPageProps {
  onLogin: (email: string, rememberMe: boolean) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState<string>(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState<string>(DEMO_CREDENTIALS.password);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [showForgotModal, setShowForgotModal] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid Bennett University email address.');
      return;
    }
    if (!password || password !== DEMO_CREDENTIALS.password) {
      setError('Invalid password. Please check your password and try again.');
      return;
    }

    onLogin(trimmedEmail, rememberMe);
  };

  const handleFillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col lg:flex-row">
      {/* Left Institutional Architectural Panel */}
      <div className="relative lg:w-[46%] xl:w-[48%] bg-[#101B35] text-white flex flex-col justify-between overflow-hidden min-h-[260px] lg:min-h-screen">
        {!imgError ? (
          <img
            src="/src/assets/images/bennett_campus_architecture_1797573026711.jpg"
            alt="Bennett University modern architectural campus atrium at twilight"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#101B35] via-[#17284E] to-[#2855C7]/40" />
        )}

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101B35] via-[#101B35]/75 to-[#101B35]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex items-center justify-between">
          <BrandLogo variant="light" />
          <span className="text-xs font-medium text-slate-300 tracking-wide">
            Bennett University · AY 2024–25
          </span>
        </div>

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-6 max-w-xl">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#35B9E9]">
              Student Financial Ledger
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white [text-wrap:balance]">
              Your University. Your Payments. One Dashboard.
            </h2>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
              Access verified semester-wise university payments, ECED extra course fee statements,
              internship receipts, and consolidated PDF financial summaries in one unified portal.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
            <div>
              <p className="text-xs text-slate-300">Program</p>
              <p className="font-display text-sm font-semibold text-white mt-0.5">B.Tech — ECE</p>
            </div>
            <div>
              <p className="text-xs text-slate-300">Semesters</p>
              <p className="font-display text-sm font-semibold text-white mt-0.5 tabular-nums">
                Sem 1 – Sem 5
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-300">Documents</p>
              <p className="font-display text-sm font-semibold text-white mt-0.5">Instant PDF</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-[440px] space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-7 sm:p-9 space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center">
                <BrandLogo variant="dark" />
              </div>
              <h1 className="font-display text-2xl font-bold text-[#101B35] pt-2 [text-wrap:balance]">
                Welcome to BennettPay
              </h1>
              <p className="text-sm text-slate-600">Student Financial Management Portal</p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="university-email"
                  className="block text-xs font-semibold text-[#101B35]"
                >
                  University Email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="university-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e24eceu0005@bennett.edu.in"
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FAFC] pl-10 pr-4 py-2.5 text-sm text-[#101B35] placeholder:text-slate-400 focus:border-[#2855C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2855C7]/20 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-password"
                    className="block text-xs font-semibold text-[#101B35]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(true)}
                    className="text-xs font-medium text-[#2855C7] hover:text-[#101B35] transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="portal-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FAFC] pl-10 pr-11 py-2.5 text-sm text-[#101B35] placeholder:text-slate-400 focus:border-[#2855C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2855C7]/20 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#101B35] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#2855C7] focus:ring-[#2855C7]"
                  />
                  <span className="text-xs font-medium text-slate-600">Remember me</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2855C7] hover:bg-[#1E44A8] active:bg-[#101B35] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Sign In to BennettPay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2855C7]">
                  <KeyRound className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="forgot-title" className="font-display text-base font-bold text-[#101B35]">
                    Portal Access Recovery
                  </h3>
                  <p className="text-xs text-slate-500">Student account sign-in assistance</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Use your registered Bennett University student email and portal password below to
              access your BennettPay financial dashboard.
            </p>

            <div className="rounded-xl bg-[#F4F6FA] p-3.5 text-xs font-mono text-[#101B35] space-y-1">
              <div>University Email: {DEMO_CREDENTIALS.email}</div>
              <div>Portal Password: {DEMO_CREDENTIALS.password}</div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleFillDemo();
                  setShowForgotModal(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2855C7] hover:bg-[#1E44A8] text-xs font-semibold text-white cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Autofill Student Credentials</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

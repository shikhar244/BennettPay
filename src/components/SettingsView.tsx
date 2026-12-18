import React from 'react';
import { Sliders } from 'lucide-react';
import { BennettPayStore, PortalSettings } from '../types/finance';

interface SettingsViewProps {
  store: BennettPayStore;
  onUpdateSettings: (next: PortalSettings) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  store,
  onUpdateSettings,
}) => {
  const { settings } = store;

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Portal Preferences */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#101B35] text-white">
            <Sliders className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#101B35]">
              Display &amp; Portal Preferences
            </h2>
            <p className="text-xs text-slate-500">
              Preferences persist automatically in local browser storage
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100 text-sm">
          <div className="py-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#101B35]">Currency Formatting</p>
              <p className="text-xs text-slate-500">
                Choose between Indian Rupee symbol (₹) or ISO code (INR)
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#F4F6FA] rounded-xl">
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, currencyDisplay: 'INR_SYMBOL' })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  settings.currencyDisplay === 'INR_SYMBOL'
                    ? 'bg-white text-[#101B35] shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                ₹ Symbol
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, currencyDisplay: 'INR_CODE' })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  settings.currencyDisplay === 'INR_CODE'
                    ? 'bg-white text-[#101B35] shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                INR Code
              </button>
            </div>
          </div>

          <div className="py-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#101B35]">Compact Ledger Table Rows</p>
              <p className="text-xs text-slate-500">
                Reduce vertical row padding in Complete Transaction History
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.compactTables}
              onClick={() =>
                onUpdateSettings({ ...settings, compactTables: !settings.compactTables })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                settings.compactTables ? 'bg-[#2855C7]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  settings.compactTables ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="py-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#101B35]">Automated Receipt Confirmations</p>
              <p className="text-xs text-slate-500">
                Show confirmation toast alerts when statements are generated
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.emailReceipts}
              onClick={() =>
                onUpdateSettings({ ...settings, emailReceipts: !settings.emailReceipts })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                settings.emailReceipts ? 'bg-[#2855C7]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  settings.emailReceipts ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

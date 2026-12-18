import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Info,
  CheckCheck,
  ArrowUpRight,
} from 'lucide-react';
import { NavPage, NotificationKind, PortalNotification } from '../types/finance';

interface NotificationsViewProps {
  notifications: PortalNotification[];
  onToggleRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigate: (page: NavPage) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onToggleRead,
  onMarkAllRead,
  onNavigate,
}) => {
  const [filterKind, setFilterKind] = useState<'all' | NotificationKind>('all');

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (filterKind === 'all') return notifications;
    return notifications.filter((n) => n.kind === filterKind);
  }, [notifications, filterKind]);

  const getKindVisuals = (kind: NotificationKind) => {
    if (kind === 'success') {
      return {
        icon: CheckCircle2,
        container: 'border-emerald-200/90 bg-emerald-50/40',
        iconBox: 'bg-emerald-100 text-emerald-700',
        tag: 'text-emerald-700',
        tagLabel: 'Verified',
      };
    }
    if (kind === 'pending') {
      return {
        icon: Clock,
        container: 'border-orange-200/90 bg-orange-50/50',
        iconBox: 'bg-orange-100 text-orange-700',
        tag: 'text-orange-700',
        tagLabel: 'Awaiting Action',
      };
    }
    return {
      icon: Info,
      container: 'border-sky-200/90 bg-sky-50/45',
      iconBox: 'bg-sky-100 text-[#2855C7]',
      tag: 'text-[#2855C7]',
      tagLabel: 'Information',
    };
  };

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Header Toolbar */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#101B35]">
            Notification Center
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {unreadCount} unread {unreadCount === 1 ? 'alert' : 'alerts'} across your payment
            ledgers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#F4F6FA] rounded-xl">
            {(['all', 'success', 'pending', 'info'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterKind(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer whitespace-nowrap ${
                  filterKind === tab
                    ? 'bg-white text-[#101B35] shadow-sm'
                    : 'text-slate-600 hover:text-[#101B35]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#101B35] cursor-pointer whitespace-nowrap"
            >
              <CheckCheck className="h-3.5 w-3.5 text-[#2855C7]" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </section>

      {/* Notification List */}
      <section className="space-y-3">
        {visibleNotifications.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center text-sm text-slate-500">
            No notifications in this category.
          </div>
        ) : (
          visibleNotifications.map((notif) => {
            const visuals = getKindVisuals(notif.kind);
            const Icon = visuals.icon;
            return (
              <div
                key={notif.id}
                className={`rounded-2xl border p-5 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                  notif.read ? 'bg-white border-slate-200/90' : visuals.container
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${visuals.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`font-semibold ${visuals.tag}`}>{visuals.tagLabel}</span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-500 font-mono">{notif.timestamp}</span>
                      {!notif.read && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-semibold text-[#2855C7]">Unread</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#101B35]">
                      {notif.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {notif.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 sm:ml-4">
                  <button
                    type="button"
                    onClick={() => onToggleRead(notif.id)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer whitespace-nowrap"
                  >
                    {notif.read ? 'Mark Unread' : 'Mark Read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(notif.targetPage)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#101B35] hover:bg-[#1B2C52] text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};

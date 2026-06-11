import React from 'react';
import { AlertCircle, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { getDaysRemaining, formatDisplayDate } from '../utils/dateHelpers';

export default function UpcomingReminders({ subscriptions, currency }) {
  // Filter subscriptions that are active AND due in <= 7 days
  const upcomingSubs = subscriptions
    .filter(sub => sub.isActive)
    .map(sub => ({
      ...sub,
      daysRemaining: getDaysRemaining(sub.billingDate)
    }))
    .filter(sub => sub.daysRemaining >= 0 && sub.daysRemaining <= 7)
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  if (upcomingSubs.length === 0) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl border border-emerald-200/50 bg-emerald-50/20 dark:border-emerald-950/20 dark:bg-emerald-950/10 text-emerald-800 dark:text-emerald-300 w-full shadow-sm animate-slide-up">
        <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
        <div className="text-sm font-medium">
          Awesome! No upcoming payments due in the next 7 days.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full animate-slide-up">
      {/* Alert Header Banner */}
      <div className="flex items-center justify-between p-4 rounded-xl border border-amber-200/60 bg-amber-50/30 dark:border-amber-950/30 dark:bg-amber-950/15 text-amber-800 dark:text-amber-300 shadow-sm">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 animate-bounce" />
          <div>
            <h3 className="text-sm font-semibold">Upcoming Payments Alert</h3>
            <p className="text-xs text-amber-700/80 dark:text-amber-400/80 mt-0.5">
              You have {upcomingSubs.length} subscription{upcomingSubs.length > 1 ? 's' : ''} due for renewal within the next 7 days.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Due Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {upcomingSubs.map((sub) => {
          const isUrgent = sub.daysRemaining <= 3;
          return (
            <div
              key={sub.id}
              className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                isUrgent
                  ? 'border-red-200 bg-red-50/20 dark:border-red-950/40 dark:bg-red-950/15 text-red-900 dark:text-red-200'
                  : 'border-amber-200 bg-amber-50/25 dark:border-amber-950/30 dark:bg-amber-950/10 text-amber-900 dark:text-amber-200'
              } shadow-sm hover:scale-[1.01]`}
            >
              <div className="flex items-center gap-3">
                {/* Visual indicator dot */}
                <span className={`relative flex h-3 w-3`}>
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isUrgent ? 'bg-red-400 dark:bg-red-500' : 'bg-amber-400 dark:bg-amber-500'
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${
                    isUrgent ? 'bg-red-500' : 'bg-amber-500'
                  }`}></span>
                </span>
                
                <div>
                  <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    {sub.name}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      ({sub.category})
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Next: {formatDisplayDate(sub.billingDate)}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-bold text-sm text-slate-800 dark:text-slate-100">
                  {currency}{sub.amount}
                </div>
                <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1.5 ${
                  isUrgent
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                }`}>
                  {sub.daysRemaining === 0 
                    ? 'Due today' 
                    : sub.daysRemaining === 1 
                      ? 'Due tomorrow' 
                      : `Due in ${sub.daysRemaining} days`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

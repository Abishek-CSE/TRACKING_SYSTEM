import React from 'react';
import { CalendarRange, CreditCard, Sparkles, TrendingUp } from 'lucide-react';

export default function SummaryCards({ subscriptions, currency, upcomingCount }) {
  // Only count active subscriptions towards totals
  const activeSubs = subscriptions.filter(sub => sub.isActive);
  const activeCount = activeSubs.length;

  const totalMonthly = activeSubs.reduce((sum, sub) => sum + Number(sub.amount), 0);
  const totalYearly = totalMonthly * 12;

  // Helper to format currency values nicely
  const formatValue = (value) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(value);
  };

  const cards = [
    {
      title: 'Total Monthly Cost',
      value: `${currency}${formatValue(totalMonthly)}`,
      subtext: 'Sum of active plans',
      icon: <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      colorClass: 'border-l-4 border-indigo-500 bg-gradient-to-br from-indigo-50/40 to-white dark:from-indigo-950/20 dark:to-slate-900/50'
    },
    {
      title: 'Estimated Yearly Cost',
      value: `${currency}${formatValue(totalYearly)}`,
      subtext: 'Monthly total × 12',
      icon: <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      colorClass: 'border-l-4 border-emerald-500 bg-gradient-to-br from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-slate-900/50'
    },
    {
      title: 'Active Subscriptions',
      value: activeCount,
      subtext: `${subscriptions.length} total added`,
      icon: <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      colorClass: 'border-l-4 border-blue-500 bg-gradient-to-br from-blue-50/40 to-white dark:from-blue-950/20 dark:to-slate-900/50'
    },
    {
      title: 'Upcoming Payments',
      value: upcomingCount,
      subtext: 'Due in next 7 days',
      icon: <CalendarRange className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      colorClass: `border-l-4 ${
        upcomingCount > 0 
          ? 'border-amber-500 bg-gradient-to-br from-amber-50/50 to-white dark:from-amber-950/30 dark:to-slate-900/50 animate-pulse-slow' 
          : 'border-slate-300 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-950/10'
      }`
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full animate-slide-up">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`flex items-start justify-between p-5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${card.colorClass} backdrop-blur-sm`}
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              {card.title}
            </span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight mt-1">
              {card.value}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {card.subtext}
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-800/80 shadow-sm border border-slate-200/30 dark:border-slate-700/30 flex items-center justify-center">
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

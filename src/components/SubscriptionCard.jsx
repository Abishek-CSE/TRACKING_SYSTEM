import React from 'react';
import { Calendar, RefreshCw, Edit3, Trash2, ShieldCheck, ShieldAlert, Sparkles } from 'lucide-react';
import { getDaysRemaining, formatDisplayDate } from '../utils/dateHelpers';

// Brand colors and custom styles for common services
const BRAND_PRESETS = {
  netflix: { name: 'Netflix', bg: 'bg-black text-red-600 border-red-950/20', accent: '#E50914' },
  spotify: { name: 'Spotify', bg: 'bg-[#191414] text-[#1DB954] border-emerald-950/20', accent: '#1DB954' },
  prime: { name: 'Amazon Prime', bg: 'bg-[#00050d] text-[#00A8E8] border-sky-950/20', accent: '#00A8E8' },
  amazon: { name: 'Amazon Prime', bg: 'bg-[#00050d] text-[#00A8E8] border-sky-950/20', accent: '#00A8E8' },
  youtube: { name: 'YouTube', bg: 'bg-red-50 text-red-600 border-red-200 dark:bg-[#1f0000] dark:text-red-500 dark:border-red-950/20', accent: '#FF0000' },
  hotstar: { name: 'Hotstar', bg: 'bg-[#000b1e] text-amber-500 border-indigo-950/20', accent: '#002B73' },
  disney: { name: 'Disney+', bg: 'bg-[#040e28] text-sky-400 border-blue-950/20', accent: '#0063E5' },
  apple: { name: 'Apple One', bg: 'bg-slate-900 text-slate-100 border-slate-800 dark:bg-slate-800 dark:text-slate-100', accent: '#000000' },
  github: { name: 'GitHub Copilot', bg: 'bg-[#24292e] text-white border-slate-850', accent: '#24292E' },
  notion: { name: 'Notion', bg: 'bg-white text-black border-slate-200 dark:bg-slate-950 dark:text-slate-50 dark:border-slate-800', accent: '#000000' },
  chatgpt: { name: 'ChatGPT', bg: 'bg-[#0f766e] text-white border-teal-850', accent: '#10a37f' },
  openai: { name: 'OpenAI', bg: 'bg-[#0f766e] text-white border-teal-850', accent: '#10a37f' },
  canva: { name: 'Canva', bg: 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white border-purple-900/10', accent: '#00C4CC' }
};

export default function SubscriptionCard({
  subscription,
  currency,
  onEdit,
  onDelete,
  onToggleActive
}) {
  const { id, name, amount, billingDate, category, isActive, autoRenew } = subscription;
  
  // Calculate remaining days
  const daysRemaining = getDaysRemaining(billingDate);
  const isDueSoon = daysRemaining >= 0 && daysRemaining <= 7;
  const isUrgent = daysRemaining <= 3;

  // Find brand configurations
  const key = name.toLowerCase().replace(/[\s\W]+/g, '');
  const brand = Object.keys(BRAND_PRESETS).find(b => key.includes(b));
  const brandPreset = brand ? BRAND_PRESETS[brand] : null;

  // Get initial letters
  const getInitials = (str) => {
    return str.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  // Determine outer card classes based on states
  let cardBorderClass = 'border-slate-200/50 dark:border-slate-800/40';
  let cardBgClass = 'bg-white/80 dark:bg-slate-900/60';
  let badgeUrgencyClass = '';

  if (isActive) {
    if (isDueSoon) {
      if (isUrgent) {
        cardBorderClass = 'border-red-400 dark:border-red-900 shadow-sm shadow-red-500/5 ring-1 ring-red-500/20';
        cardBgClass = 'bg-gradient-to-br from-red-50/20 to-white dark:from-red-950/10 dark:to-slate-900/60';
        badgeUrgencyClass = 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-300';
      } else {
        cardBorderClass = 'border-amber-400 dark:border-amber-900 shadow-sm shadow-amber-500/5 ring-1 ring-amber-500/15';
        cardBgClass = 'bg-gradient-to-br from-amber-50/15 to-white dark:from-amber-950/5 dark:to-slate-900/60';
        badgeUrgencyClass = 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300';
      }
    }
  } else {
    // Dim inactive card
    cardBgClass = 'bg-slate-50/40 dark:bg-slate-950/20 opacity-60';
  }

  return (
    <div className={`group relative flex flex-col justify-between p-5 rounded-xl border ${cardBorderClass} ${cardBgClass} transition-all duration-300 glow-card hover:-translate-y-1 backdrop-blur-sm`}>
      {/* Upper row: brand image, name, active toggle */}
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-center gap-3 overflow-hidden">
          {/* Logo / Initials */}
          {brandPreset ? (
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-lg shadow-sm border border-slate-200/10 ${brandPreset.bg}`}>
              {getInitials(name)}
            </div>
          ) : (
            <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white shadow-md">
              {getInitials(name)}
            </div>
          )}

          <div className="overflow-hidden">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate text-[15px] m-0" title={name}>
              {name}
            </h3>
            <span className="inline-block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">
              {category}
            </span>
          </div>
        </div>

        {/* Active/Inactive switch */}
        <label className="relative inline-flex items-center cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isActive}
            onChange={() => onToggleActive(id)}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 dark:bg-slate-850 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 dark:peer-checked:bg-indigo-500"></div>
        </label>
      </div>

      {/* Middle row: price and billing details */}
      <div className="my-5 flex items-baseline justify-between">
        <div>
          <span className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
            {currency}{new Intl.NumberFormat('en-IN').format(amount)}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium ml-1">
            /mo
          </span>
        </div>

        {/* Auto renew status */}
        <div className="flex items-center gap-1">
          {autoRenew ? (
            <span
              className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400"
              title="Auto-renewal Active"
            >
              <RefreshCw className="w-3 h-3 animate-spin-slow" />
              <span>Auto</span>
            </span>
          ) : (
            <span
              className="flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 dark:text-slate-500"
              title="Manual payment"
            >
              <Calendar className="w-3 h-3" />
              <span>Manual</span>
            </span>
          )}
        </div>
      </div>

      {/* Lower Row: Date alert or status & edit buttons */}
      <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 flex flex-col xs:flex-row items-stretch xs:items-center justify-between gap-3.5">
        <div className="text-left flex-1 min-w-0">
          {isActive ? (
            isDueSoon ? (
              // Alert badge if due soon
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${badgeUrgencyClass} w-max`}>
                {isUrgent ? <ShieldAlert className="w-3.5 h-3.5 text-red-500" /> : <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />}
                <span className="text-[11px] font-bold">
                  {daysRemaining === 0 ? 'Due today' : daysRemaining === 1 ? 'Due tomorrow' : `Due in ${daysRemaining} days`}
                </span>
              </div>
            ) : (
              // Standard billing display
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Next: {formatDisplayDate(billingDate)}</span>
              </div>
            )
          ) : (
            // Dimmed status
            <span className="inline-block text-[11px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/40 px-2 py-0.5 rounded">
              Suspended
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 justify-end">
          <button
            onClick={() => onEdit(subscription)}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
            title="Edit Details"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-550 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 rounded-lg transition-colors cursor-pointer"
            title="Remove Subscription"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

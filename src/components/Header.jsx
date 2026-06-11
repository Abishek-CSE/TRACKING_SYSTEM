import React from 'react';
import { Sun, Moon, Plus, Wallet, DollarSign } from 'lucide-react';

export default function Header({
  activeCurrency,
  setActiveCurrency,
  onOpenAddModal
}) {
  const currencies = [
    { symbol: '₹', label: 'INR (₹)' },
    { symbol: '$', label: 'USD ($)' },
    { symbol: '€', label: 'EUR (€)' },
    { symbol: '£', label: 'GBP (£)' },
    { symbol: '¥', label: 'JPY (¥)' },
    { symbol: 'A$', label: 'AUD (A$)' },
    { symbol: 'C$', label: 'CAD (C$)' },
    { symbol: 'CHF', label: 'CHF (Fr)' },
    { symbol: '¥', label: 'CNY (¥)' },
    { symbol: 'kr', label: 'SEK (kr)' },
    { symbol: 'NZ$', label: 'NZD (NZ$)' },
    { symbol: '₱', label: 'PHP (₱)' },
    { symbol: 'S$', label: 'SGD (S$)' },
    { symbol: 'HK$', label: 'HKD (HK$)' },
    { symbol: 'kr', label: 'NOK (kr)' },
    { symbol: '₩', label: 'KRW (₩)' },
    { symbol: '₺', label: 'TRY (₺)' },
    { symbol: '₽', label: 'RUB (₽)' },
    { symbol: 'R$', label: 'BRL (R$)' },
    { symbol: 'R', label: 'ZAR (R)' },
    { symbol: 'AED', label: 'AED' }
  ];



  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-200/50 dark:border-slate-800/40 px-4 py-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-600 dark:bg-indigo-500 rounded-xl text-white shadow-lg shadow-indigo-600/20 dark:shadow-indigo-500/20 flex items-center justify-center">
          <Wallet className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 m-0 leading-none">
            Navi
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Smart Subscription Expense Manager
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        {/* Currency Selector */}
        <div className="relative">
          <select
            value={activeCurrency}
            onChange={(e) => setActiveCurrency(e.target.value)}
            className="appearance-none bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 pl-3 pr-8 py-2 rounded-lg text-sm font-medium border border-transparent focus:border-indigo-500 focus:outline-none cursor-pointer transition-colors duration-200"
          >
            {currencies.map((curr) => (
              <option key={curr.symbol} value={curr.symbol}>
                {curr.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500 dark:text-slate-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>



        {/* Add Subscription Button */}
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium shadow-md shadow-red-600/20 hover:shadow-red-600/30 active:scale-95 transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden xs:inline">Add Subscription</span>
        </button>
      </div>
    </header>
  );
}

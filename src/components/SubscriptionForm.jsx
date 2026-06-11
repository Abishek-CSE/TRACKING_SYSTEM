import React, { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Tag, RefreshCcw, Landmark } from 'lucide-react';

const CATEGORIES = [
  'OTT',
  'Entertainment',
  'Music',
  'Productivity',
  'Utilities',
  'Health & Fitness',
  'Other'
];

export default function SubscriptionForm({
  isOpen,
  onClose,
  onSubmit,
  editingSubscription,
  currency
}) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [billingDate, setBillingDate] = useState('');
  const [category, setCategory] = useState('Entertainment');
  const [autoRenew, setAutoRenew] = useState(true);

  // Errors state
  const [errors, setErrors] = useState({});

  // Sync state if editing
  useEffect(() => {
    if (editingSubscription) {
      setName(editingSubscription.name || '');
      setAmount(editingSubscription.amount || '');
      setBillingDate(editingSubscription.billingDate || '');
      setCategory(editingSubscription.category || 'Entertainment');
      setAutoRenew(editingSubscription.autoRenew !== undefined ? editingSubscription.autoRenew : true);
    } else {
      // Reset for add mode
      setName('');
      setAmount('');
      
      // Default to today's date formatted as YYYY-MM-DD
      const today = new Date().toISOString().split('T')[0];
      setBillingDate(today);
      setCategory('OTT');
      setAutoRenew(true);
    }
    setErrors({});
  }, [editingSubscription, isOpen]);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Service name is required';
    }
    if (!amount || Number(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    if (!billingDate) {
      newErrors.billingDate = 'Billing date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      id: editingSubscription ? editingSubscription.id : null,
      name: name.trim(),
      amount: Number(amount),
      billingDate,
      category,
      autoRenew,
      isActive: editingSubscription ? editingSubscription.isActive : true
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md glass-modal rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800/40 p-6 animate-slide-up z-10">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200/50 dark:border-slate-800/40">
          <h2 className="text-xl font-bold text-slate-850 dark:text-slate-50 m-0">
            {editingSubscription ? 'Edit Subscription' : 'Add Subscription'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4 mt-4 text-left">
          {/* Service Name */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Service Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Landmark className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Netflix, Spotify, Notion, etc."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full bg-slate-50/50 border ${
                  errors.name ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200/80 dark:border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                } dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-500 font-semibold mt-1">{errors.name}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Monthly Amount ({currency})
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 font-bold text-sm">
                {currency}
              </span>
              <input
                type="number"
                step="any"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full bg-slate-50/50 border ${
                  errors.amount ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200/80 dark:border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                } dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors`}
              />
            </div>
            {errors.amount && <p className="text-xs text-red-500 font-semibold mt-1">{errors.amount}</p>}
          </div>

          {/* Billing Date */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Next Billing Date
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Calendar className="w-4 h-4" />
              </span>
              <input
                type="date"
                value={billingDate}
                onChange={(e) => setBillingDate(e.target.value)}
                className={`w-full bg-slate-50/50 border ${
                  errors.billingDate ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200/80 dark:border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                } dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 transition-colors`}
              />
            </div>
            {errors.billingDate && <p className="text-xs text-red-500 font-semibold mt-1">{errors.billingDate}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Tag className="w-4 h-4" />
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200/80 dark:border-slate-800 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors cursor-pointer appearance-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 dark:text-slate-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Auto Renewal */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-xl select-none">
            <div className="flex items-center gap-2">
              <RefreshCcw className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <div>
                <span className="block text-sm font-semibold text-slate-850 dark:text-slate-200">
                  Auto-Renewal
                </span>
                <span className="block text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  Renew automatically when due
                </span>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoRenew}
                onChange={() => setAutoRenew(!autoRenew)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 dark:bg-slate-850 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 dark:peer-checked:bg-indigo-500"></div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-center shadow-lg shadow-indigo-600/10"
            >
              {editingSubscription ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

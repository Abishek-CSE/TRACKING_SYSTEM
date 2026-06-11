import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import UpcomingReminders from './components/UpcomingReminders';
import DonutChart from './components/DonutChart';
import Filters from './components/Filters';
import SubscriptionCard from './components/SubscriptionCard';
import SubscriptionForm from './components/SubscriptionForm';
import { isUpcomingDue } from './utils/dateHelpers';
import { Download, PlusCircle, Smile } from 'lucide-react';
import './App.css';

// Pre-populate mock subscriptions on first load to make the app look stunning immediately
const getMockSubscriptions = () => {
  return [];
};

function App() {
  // Global Subscriptions State
  const [subscriptions, setSubscriptions] = useState(() => {
    const saved = localStorage.getItem('project_subscriptions');
    return saved ? JSON.parse(saved) : getMockSubscriptions();
  });

  // Global Currency State
  const [activeCurrency, setActiveCurrency] = useState(() => {
    return localStorage.getItem('project_currency') || '₹';
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('due-asc');
  const [maxPrice, setMaxPrice] = useState(5000);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState(null);

  // Sync subscriptions to local storage
  useEffect(() => {
    localStorage.setItem('project_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  // Force dark mode for the black & lavender theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Sync currency to local storage
  useEffect(() => {
    localStorage.setItem('project_currency', activeCurrency);
  }, [activeCurrency]);

  // Determine highest subscription price to set range slider maximum
  const highestPrice = subscriptions.length > 0
    ? Math.max(...subscriptions.map(sub => Number(sub.amount)))
    : 1000;

  // Removed the useEffect that caused infinite re-renders and slowness

  // Handler: Add or Update Subscription
  const handleAddOrUpdate = (subData) => {
    if (subData.id) {
      // Update
      setSubscriptions(prev =>
        prev.map(sub => sub.id === subData.id ? subData : sub)
      );
    } else {
      // Add
      const newSub = {
        ...subData,
        id: Date.now().toString()
      };
      setSubscriptions(prev => [...prev, newSub]);
    }
    setIsModalOpen(false);
    setEditingSubscription(null);
  };

  // Handler: Delete Subscription
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this subscription?')) {
      setSubscriptions(prev => prev.filter(sub => sub.id !== id));
    }
  };

  // Handler: Toggle Active/Inactive
  const handleToggleActive = (id) => {
    setSubscriptions(prev =>
      prev.map(sub => sub.id === id ? { ...sub, isActive: !sub.isActive } : sub)
    );
  };

  // Handler: Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('due-asc');
    setMaxPrice(Math.max(highestPrice, 1000));
  };

  // Helper: Get remaining days for sorting
  const getDaysRemainingForSort = (dateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const billDate = new Date(dateStr);
    billDate.setHours(0, 0, 0, 0);

    if (isNaN(billDate.getTime())) return 9999;
    if (billDate >= today) {
      return Math.ceil((billDate - today) / (1000 * 60 * 60 * 24));
    }

    // Roll forward to calculate proper remaining days for past subscriptions
    const rolled = new Date(billDate);
    while (rolled < today) {
      rolled.setMonth(rolled.getMonth() + 1);
    }
    return Math.ceil((rolled - today) / (1000 * 60 * 60 * 24));
  };

  // Process subscriptions through filters & sorting
  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || sub.category === selectedCategory;
    const matchesPrice = Number(sub.amount) <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'due-asc':
        return getDaysRemainingForSort(a.billingDate) - getDaysRemainingForSort(b.billingDate);
      case 'price-desc':
        return Number(b.amount) - Number(a.amount);
      case 'price-asc':
        return Number(a.amount) - Number(b.amount);
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      default:
        return 0;
    }
  });

  // Calculate upcoming due count
  const upcomingCount = subscriptions.filter(
    sub => sub.isActive && isUpcomingDue(sub.billingDate)
  ).length;

  // Export to CSV Function
  const handleExportCSV = () => {
    if (subscriptions.length === 0) {
      alert('No subscriptions to export.');
      return;
    }
    const headers = ['Name', 'Category', 'Amount', 'Billing Date', 'Status', 'Auto-Renew'];
    const rows = subscriptions.map(sub => [
      `"${sub.name.replace(/"/g, '""')}"`,
      sub.category,
      sub.amount,
      sub.billingDate,
      sub.isActive ? 'Active' : 'Suspended',
      sub.autoRenew ? 'On' : 'Off'
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `SubTracker_Export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-black via-purple-950/40 to-black text-slate-100 pb-16 flex flex-col items-center">
      {/* Header Widget */}
      <Header
        activeCurrency={activeCurrency}
        setActiveCurrency={setActiveCurrency}
        onOpenAddModal={() => {
          setEditingSubscription(null);
          setIsModalOpen(true);
        }}
      />

      {/* Main Content Layout */}
      <main className="max-w-7xl w-full px-4 md:px-8 mt-6 flex flex-col gap-6">
        
        {/* Metric Summaries Grid */}
        <SummaryCards
          subscriptions={subscriptions}
          currency={activeCurrency}
          upcomingCount={upcomingCount}
        />

        {/* Reminders section & Analytics ring */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <UpcomingReminders
              subscriptions={subscriptions}
              currency={activeCurrency}
            />
          </div>
          <div className="lg:col-span-1">
            <DonutChart
              subscriptions={subscriptions}
              currency={activeCurrency}
            />
          </div>
        </div>

        {/* Filters and Controls Widget */}
        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          highestPossiblePrice={Math.max(highestPrice, 1000)}
          currency={activeCurrency}
          onResetFilters={handleResetFilters}
        />

        {/* Subscriptions Grid Container */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-850 dark:text-slate-100 m-0">
                Subscriptions List
              </h2>
              <p className="text-xs text-slate-550 dark:text-slate-400 mt-1">
                Showing {filteredSubscriptions.length} of {subscriptions.length} plan{subscriptions.length !== 1 && 's'}
              </p>
            </div>
            
            {/* Export data button */}
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg text-xs font-semibold text-slate-650 dark:text-slate-350 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          {filteredSubscriptions.length === 0 ? (
            /* Empty State Container */
            <div className="flex flex-col items-center justify-center p-12 bg-white/40 dark:bg-slate-900/20 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl shadow-sm text-center">
              <Smile className="w-10 h-10 text-slate-400 dark:text-slate-500 mb-3" />
              <h3 className="font-bold text-slate-700 dark:text-slate-300">No subscriptions found</h3>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1 max-w-sm">
                Try widening your search queries, clearing category filters, adjusting the budget limit, or add a brand new plan!
              </p>
              <button
                onClick={() => {
                  setEditingSubscription(null);
                  setIsModalOpen(true);
                }}
                className="mt-4 flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add First Subscription</span>
              </button>
            </div>
          ) : (
            /* Subscription Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-slide-up">
              {filteredSubscriptions.map((sub) => (
                <SubscriptionCard
                  key={sub.id}
                  subscription={sub}
                  currency={activeCurrency}
                  onEdit={(subData) => {
                    setEditingSubscription(subData);
                    setIsModalOpen(true);
                  }}
                  onDelete={handleDelete}
                  onToggleActive={handleToggleActive}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Add / Edit Modal Drawer */}
      <SubscriptionForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSubscription(null);
        }}
        onSubmit={handleAddOrUpdate}
        editingSubscription={editingSubscription}
        currency={activeCurrency}
      />
    </div>
  );
}

export default App;

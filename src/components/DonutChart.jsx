import React, { useState } from 'react';

// Color map for categories
const CATEGORY_COLORS = {
  'Entertainment': '#f43f5e', // Rose
  'Music': '#10b981',         // Emerald
  'Productivity': '#a855f7',  // Purple
  'Utilities': '#f59e0b',     // Amber
  'OTT': '#6366f1',           // Indigo
  'Health & Fitness': '#06b6d4', // Cyan
  'Other': '#64748b'          // Slate
};

export default function DonutChart({ subscriptions, currency }) {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  // Filter active subscriptions
  const activeSubs = subscriptions.filter(sub => sub.isActive);
  const totalCost = activeSubs.reduce((sum, sub) => sum + Number(sub.amount), 0);

  // Calculate costs by category
  const categoryTotalsMap = activeSubs.reduce((acc, sub) => {
    const cat = sub.category || 'Other';
    acc[cat] = (acc[cat] || 0) + Number(sub.amount);
    return acc;
  }, {});

  // Convert to array and calculate percentage
  const chartData = Object.entries(categoryTotalsMap).map(([category, amount]) => ({
    category,
    amount,
    percentage: totalCost > 0 ? (amount / totalCost) * 100 : 0,
    color: CATEGORY_COLORS[category] || CATEGORY_COLORS['Other']
  })).sort((a, b) => b.amount - a.amount);

  // SVG parameters
  const size = 200;
  const strokeWidth = 24;
  const radius = 60;
  const circumference = 2 * Math.PI * radius; // ~376.99

  let accumulatedPercentage = 0;

  return (
    <div className="glass-panel border border-slate-200/50 dark:border-slate-800/40 rounded-xl p-6 flex flex-col md:flex-row items-center justify-center gap-8 shadow-sm backdrop-blur-sm animate-fade-in w-full">
      {/* Chart Section */}
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {totalCost === 0 ? (
          // Empty State Circle
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              className="dark:stroke-slate-800"
              strokeWidth={strokeWidth}
            />
          </svg>
        ) : (
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
            {chartData.map((data, index) => {
              const sliceCircumference = (data.amount / totalCost) * circumference;
              const offset = circumference - (accumulatedPercentage / 100) * circumference;
              accumulatedPercentage += (data.amount / totalCost) * 100;

              const isHovered = hoveredCategory === data.category;

              return (
                <circle
                  key={data.category}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke={data.color}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={`${sliceCircumference} ${circumference}`}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  onMouseEnter={() => setHoveredCategory(data.category)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className="transition-all duration-300 cursor-pointer origin-center"
                  style={{
                    transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                    opacity: hoveredCategory && !isHovered ? 0.6 : 1
                  }}
                />
              );
            })}
          </svg>
        )}

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none p-4">
          {totalCost === 0 ? (
            <>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Expenses
              </span>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                No active plans
              </span>
            </>
          ) : hoveredCategory ? (
            // Hover state details
            (() => {
              const hoveredData = chartData.find(d => d.category === hoveredCategory);
              return (
                <div className="animate-fade-in flex flex-col items-center">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white uppercase tracking-wider mb-1"
                    style={{ backgroundColor: hoveredData.color }}
                  >
                    {hoveredCategory}
                  </span>
                  <span className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                    {currency}{new Intl.NumberFormat('en-IN').format(hoveredData.amount)}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {hoveredData.percentage.toFixed(1)}%
                  </span>
                </div>
              );
            })()
          ) : (
            // Default center details
            <>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Total Active
              </span>
              <span className="text-xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                {currency}{new Intl.NumberFormat('en-IN').format(totalCost)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                / month
              </span>
            </>
          )}
        </div>
      </div>

      {/* Legends Section */}
      <div className="flex-1 flex flex-col gap-2.5 w-full">
        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
          Category Distribution
        </h4>
        
        {totalCost === 0 ? (
          <p className="text-sm text-slate-400 dark:text-slate-500">
            No active subscriptions to display category data. Toggle subscriptions back on or add a new plan!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
            {chartData.map((data) => {
              const isHovered = hoveredCategory === data.category;
              return (
                <div
                  key={data.category}
                  onMouseEnter={() => setHoveredCategory(data.category)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`flex items-center justify-between p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                    isHovered
                      ? 'border-indigo-200 bg-indigo-50/20 dark:border-indigo-950/40 dark:bg-indigo-950/15'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: data.color }}
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                      {data.category}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0 pl-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {currency}{new Intl.NumberFormat('en-IN').format(data.amount)}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 ml-1.5 font-medium">
                      ({data.percentage.toFixed(0)}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

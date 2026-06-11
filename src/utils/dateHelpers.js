/**
 * Date utility helpers for Subscription Expense Tracker
 */

/**
 * Calculates the next billing date for a subscription.
 * If the original billing date is in the past, it automatically rolls forward
 * month-by-month to find the next upcoming payment date.
 * 
 * @param {string} dateStr - The original billing date (YYYY-MM-DD)
 * @returns {Date} The next payment date
 */
export function getNextBillingDate(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const billDate = new Date(dateStr);
  billDate.setHours(0, 0, 0, 0);

  if (isNaN(billDate.getTime())) {
    return today;
  }

  // If the billing date is today or in the future, return it
  if (billDate >= today) {
    return billDate;
  }

  // If it's in the past, roll it forward monthly
  const nextDate = new Date(billDate);
  while (nextDate < today) {
    // Save current day to handle month length differences (e.g. Jan 31 -> Feb 28)
    const targetDay = billDate.getDate();
    
    // Move to next month
    nextDate.setMonth(nextDate.getMonth() + 1);
    
    // If the date rolled over to the next-next month (e.g. Feb 31 -> Mar 3),
    // set to the last day of the intended month.
    if (nextDate.getDate() !== targetDay && nextDate.getDate() < 7) {
      nextDate.setDate(0); // Sets to last day of previous month
    }
  }

  return nextDate;
}

/**
 * Calculates how many days remain until the next billing date.
 * 
 * @param {string} dateStr - The original billing date (YYYY-MM-DD)
 * @returns {number} Days remaining
 */
export function getDaysRemaining(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextBillDate = getNextBillingDate(dateStr);
  const diffTime = nextBillDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
}

/**
 * Checks if a subscription payment is due within the next N days.
 * 
 * @param {string} dateStr - The original billing date (YYYY-MM-DD)
 * @param {number} thresholdDays - Limit of days to alert (default 7)
 * @returns {boolean} True if upcoming payment is within threshold
 */
export function isUpcomingDue(dateStr, thresholdDays = 7) {
  const daysRemaining = getDaysRemaining(dateStr);
  return daysRemaining >= 0 && daysRemaining <= thresholdDays;
}

/**
 * Formats a date string or Date object into a premium, reader-friendly format: DD MMM YYYY.
 * 
 * @param {string|Date} dateInput - Date object or date string
 * @returns {string} Formatted string (e.g., "15 Jun 2026")
 */
export function formatDisplayDate(dateInput) {
  const dateObj = typeof dateInput === 'string' ? getNextBillingDate(dateInput) : dateInput;
  
  return dateObj.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

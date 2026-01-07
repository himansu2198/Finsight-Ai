import { format, formatDistance, formatRelative } from 'date-fns';

// ============================================
// FINSIGHT AI - FORMATTING UTILITIES (INDIAN RUPEE VERSION)
// ============================================

/**
 * Format number as Indian Rupee currency
 * Example: 45000 → ₹45,000
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'INR',
  locale: string = 'en-IN'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format compact currency in Indian format (Lakhs & Crores)
 * Examples: ₹1.2L, ₹3.5Cr, ₹55K
 */
export const formatCompactCurrency = (
  amount: number,
  currency: string = 'INR',
  locale: string = 'en-IN'
): string => {
  // Use Indian numbering system (Lakhs and Crores)
  if (amount >= 10000000) {
    // Crores (1 Cr = 1,00,00,000)
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) {
    // Lakhs (1 L = 1,00,000)
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    // Thousands
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format number as percentage
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format large numbers in Indian format (Lakhs, Crores)
 * Examples: 1.2L, 3.5Cr, 55K
 */
export const formatNumber = (num: number): string => {
  if (num >= 10000000) {
    // Crores
    return (num / 10000000).toFixed(1) + 'Cr';
  }
  if (num >= 100000) {
    // Lakhs
    return (num / 100000).toFixed(1) + 'L';
  }
  if (num >= 1000) {
    // Thousands
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

/**
 * Format date in Indian format
 */
export const formatDate = (date: string | Date, formatStr: string = 'dd MMM yyyy'): string => {
  if (!date) return '';
  return format(new Date(date), formatStr);
};

/**
 * Format relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date: string | Date): string => {
  if (!date) return '';
  return formatDistance(new Date(date), new Date(), { addSuffix: true });
};

/**
 * Format date relative to now (e.g., "today at 3:00 PM")
 */
export const formatRelativeDate = (date: string | Date): string => {
  if (!date) return '';
  return formatRelative(new Date(date), new Date());
};

/**
 * Get color class for change value
 */
export const getChangeColor = (value: number): string => {
  if (value > 0) return 'text-success-400';
  if (value < 0) return 'text-danger-400';
  return 'text-slate-400';
};

/**
 * Get color for risk level
 */
export const getRiskColor = (risk?: string): string => {
  switch (risk?.toLowerCase()) {
    case 'low':
      return 'success';
    case 'medium':
      return 'warning';
    case 'high':
      return 'danger';
    default:
      return 'slate';
  }
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (value: number, total: number): string => {
  if (total === 0) return '0.00';
  return ((value / total) * 100).toFixed(2);
};

/**
 * Calculate change percentage
 */
export const calculateChangePercentage = (current: number, previous: number): string => {
  if (previous === 0) return '0.00';
  return (((current - previous) / previous) * 100).toFixed(2);
};

/**
 * Format Indian phone number
 * Example: 9876543210 → +91 98765 43210
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  
  // Indian mobile number format (10 digits)
  if (cleaned.length === 10) {
    return '+91 ' + cleaned.slice(0, 5) + ' ' + cleaned.slice(5);
  }
  
  // Already has country code (11 digits starting with 91)
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return '+' + cleaned.slice(0, 2) + ' ' + cleaned.slice(2, 7) + ' ' + cleaned.slice(7);
  }
  
  return phone;
};

/**
 * Truncate text
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Generate initials from name
 */
export const getInitials = (name: string): string => {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Format account number (mask middle digits)
 */
export const formatAccountNumber = (accountNumber: string | number): string => {
  if (!accountNumber) return '';
  const str = accountNumber.toString();
  if (str.length <= 4) return str;
  return '****' + str.slice(-4);
};

/**
 * Format file size
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Format number in Indian numbering system
 * Example: 1234567 → 12,34,567
 */
export const formatIndianNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

/**
 * Format currency with decimals
 * Example: 45000.50 → ₹45,000.50
 */
export const formatCurrencyWithDecimals = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export default {
  formatCurrency,
  formatCompactCurrency,
  formatPercentage,
  formatNumber,
  formatDate,
  formatRelativeTime,
  formatRelativeDate,
  getChangeColor,
  getRiskColor,
  calculatePercentage,
  calculateChangePercentage,
  formatPhoneNumber,
  truncateText,
  getInitials,
  formatAccountNumber,
  formatFileSize,
  formatIndianNumber,
  formatCurrencyWithDecimals,
};
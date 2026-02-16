import { CURRENCY } from './constants.js';

export const formatCurrency = (amount) => {
  return `${CURRENCY}${amount.toLocaleString('en-IN')}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const formatTime = (timeString) => {
  return timeString;
};

export const formatRating = (rating) => {
  return rating.toFixed(1);
};

export const formatDuration = (duration) => {
  return duration;
};

export const calculateGST = (amount) => {
  return Math.round(amount * 0.18);
};

export const calculateTotal = (subtotal, gst = 0) => {
  return subtotal + gst;
};
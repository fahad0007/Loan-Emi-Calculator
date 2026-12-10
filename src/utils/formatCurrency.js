const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatCurrency(value) {
  if (!Number.isFinite(value)) return '—';
  return currencyFormatter.format(Math.round(value));
}

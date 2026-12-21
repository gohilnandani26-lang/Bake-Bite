/**
 * Format numeric price into Indian Rupee currency string.
 * Example: formatINR(1250) -> "₹1,250"
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}


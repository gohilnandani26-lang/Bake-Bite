/**
 * Match a product against a free-text query supporting:
 * - Product name, category, and description
 * - Exact or partial numeric price (including originalPrice when discounted)
 * - Indian Rupee symbol ("₹", "₹849", "₹ 24", "1,149", "rs 220", "inr 145")
 */
export function matchesProductSearch(product, rawQuery) {
  const normalized = rawQuery.trim().toLowerCase()
  if (!normalized) return true

  const textHaystack = `${product.name} ${product.category} ${product.description}`.toLowerCase()
  const priceStrings = [String(product.price)]
  if (product.originalPrice != null) {
    priceStrings.push(String(product.originalPrice))
  }

  // Handle full phrase match first (for multi-word product names)
  if (textHaystack.includes(normalized)) return true

  // Split into tokens while normalizing currency prefixes (e.g. "₹ 849" -> "₹849", "rs 220" -> "₹220")
  const tokens = normalized
    .replace(/(?:₹|\brs\.?(?=\s|\d|$)|\binr\b)\s*/g, '₹')
    .split(/\s+/)
    .filter(Boolean)

  if (tokens.length === 0) return true

  return tokens.every((token) => {
    // Pure currency symbol matches any product with a valid price
    if (token === '₹') {
      return typeof product.price === 'number' && !Number.isNaN(product.price)
    }

    // Price token: starts with "₹" or consists of digits/commas
    if (token.startsWith('₹') || /^[\d,]+$/.test(token)) {
      const cleanedDigits = token.replace(/[₹,]/g, '')
      if (!cleanedDigits) return true
      return priceStrings.some((p) => p.includes(cleanedDigits))
    }

    // Standard text token
    return textHaystack.includes(token)
  })
}

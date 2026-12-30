/**
 * Parse a query if it represents a price budget (e.g. "200", "₹200", "₹ 200", "rs 200", "inr 1,149").
 * Returns the numeric max price, or null if the query is not a price query.
 */
function parsePriceQuery(rawQuery) {
  const cleaned = rawQuery
    .trim()
    .toLowerCase()
    .replace(/^(?:₹|\brs\.?|\binr\b)\s*/, '')
    .replace(/,/g, '')

  if (/^\d+(?:\.\d+)?$/.test(cleaned)) {
    return Number(cleaned)
  }
  return null
}

/**
 * Filter products strictly by:
 * 1) Product Name (case-insensitive partial match — NO category, NO description)
 * 2) Price (numeric or ₹ price query returns all products priced at or below that amount)
 */
export function searchProducts(products, rawQuery) {
  const normalized = rawQuery.trim().toLowerCase()
  if (!normalized) return products

  // Standalone currency symbol matches all products with a valid price
  if (normalized === '₹' || normalized === 'rs' || normalized === 'rs.' || normalized === 'inr') {
    return products.filter((p) => typeof p.price === 'number' && !Number.isNaN(p.price))
  }

  // Pure price query (e.g. "200" or "₹200"): show products priced <= that amount
  const maxPrice = parsePriceQuery(normalized)
  if (maxPrice !== null) {
    return products
      .filter((product) => product.price <= maxPrice)
      .sort((a, b) => b.price - a.price)
  }

  // Otherwise: case-insensitive partial match on Product Name ONLY
  return products.filter((product) => product.name.toLowerCase().includes(normalized))
}

export function matchesProductSearch(product, rawQuery) {
  return searchProducts([product], rawQuery).length > 0
}

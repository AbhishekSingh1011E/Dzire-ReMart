/**
 * Format price in Indian Rupees (₹)
 * @param price - Price in rupees (number)
 * @returns Formatted price string with ₹ symbol and Indian number format
 */
export function formatIndianPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

/**
 * Format price with decimals in Indian Rupees
 * @param price - Price in rupees (number)
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted price string
 */
export function formatIndianPriceWithDecimals(price: number, decimals: number = 2): string {
  return `₹${price.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}


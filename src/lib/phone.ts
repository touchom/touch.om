// Phone helpers. Oman (+968) is the default country.

export const OMAN_CODE = "968";

/**
 * Turns whatever the customer typed into international digits (no "+").
 *   "9123 4567"        -> "96891234567"
 *   "+968 9123 4567"   -> "96891234567"
 *   "0096891234567"    -> "96891234567"
 *   "+971501234567"    -> "971501234567"  (other countries still work)
 */
export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const isInternational = trimmed.startsWith("+") || trimmed.startsWith("00");
  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);

  if (isInternational) return digits;
  if (digits.length === 8) return OMAN_CODE + digits; // local Omani number
  return digits;
}

/** Pretty version for showing on screen: "+968 9123 4567" */
export function formatPhone(raw: string): string {
  const d = normalizePhone(raw);
  if (d.startsWith(OMAN_CODE) && d.length === 11) {
    return `+968 ${d.slice(3, 7)} ${d.slice(7)}`;
  }
  return d ? `+${d}` : "";
}

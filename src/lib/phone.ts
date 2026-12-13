import { DEFAULT_COUNTRY_CODE } from './config';

/**
 * Convert any phone number a seller types into the international digits-only
 * format that wa.me links and tel: links need.
 *
 *   "0801 234 5678"    -> "2348012345678"
 *   "+234 801 234 5678" -> "2348012345678"
 *   "8012345678"       -> "2348012345678"
 *   "+233 24 123 4567" -> "233241234567"   (already international, kept as is)
 *
 * Pass a different countryCode to support other African countries later.
 */
export function toWhatsAppNumber(raw: string | null | undefined, countryCode: string = DEFAULT_COUNTRY_CODE): string {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';

  // Explicit international formats: "+234..." or "00234..."
  if (trimmed.startsWith('+')) return digits;
  if (digits.startsWith('00')) return digits.slice(2);

  const cc = countryCode.replace(/\D/g, '');
  // Already starts with the country code and is long enough to be a full number
  if (cc && digits.startsWith(cc) && digits.length >= cc.length + 9) return digits;

  // Local trunk prefix: 0801... -> 234801...
  if (digits.startsWith('0')) digits = digits.replace(/^0+/, '');
  return cc + digits;
}

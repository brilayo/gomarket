import { COUNTRIES, countryOrDefault } from './countries';
import { DEFAULT_COUNTRY_CODE } from './config';

/**
 * Convert any phone number a seller types into the international digits-only
 * format that wa.me links and tel: links need.
 *
 *   "0801 234 5678", NG     -> "2348012345678"
 *   "+234 801 234 5678"     -> "2348012345678"
 *   "0712 345678", KE       -> "254712345678"
 *   "07 01 02 03 04", CI    -> "2250701020304"  (Côte d'Ivoire keeps its 0)
 *   "+233 24 123 4567"      -> "233241234567"   (already international, kept as is)
 *
 * `country` is the seller's ISO country code (NG, KE, GH...) or a dialing
 * code (234). Listings saved before multi-country support have no country
 * and fall back to the site default (Nigeria).
 */
export function toWhatsAppNumber(raw: string | null | undefined, country?: string | null): string {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';

  // Explicit international formats: "+234..." or "00234..."
  if (trimmed.startsWith('+')) return digits;
  if (digits.startsWith('00')) return digits.slice(2);

  const info = resolveCountry(country);
  // Already starts with the country code and is long enough to be a full number
  if (digits.startsWith(info.dial) && digits.length >= info.dial.length + 7) return digits;

  // Local trunk prefix: 0801... -> 234801... (only where the 0 is not part of the number)
  if (info.trunk && digits.startsWith(info.trunk)) digits = digits.slice(info.trunk.length);
  return info.dial + digits;
}

/** Same as toWhatsAppNumber; kept as a shorter name. */
export const normalizePhone = toWhatsAppNumber;

function resolveCountry(country?: string | null) {
  if (country && /^\d+$/.test(country)) {
    return COUNTRIES.find((c) => c.dial === country) ?? { dial: country, trunk: '0' as const };
  }
  if (country) return countryOrDefault(country);
  return COUNTRIES.find((c) => c.dial === DEFAULT_COUNTRY_CODE) ?? countryOrDefault(null);
}

/** wa.me link for a seller, or '' when no usable number exists. */
export function whatsappLink(raw: string | null | undefined, country?: string | null, message?: string): string {
  const number = toWhatsAppNumber(raw, country);
  if (!number) return '';
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** tel: link in +international format, or '' when no usable number exists. */
export function telLink(raw: string | null | undefined, country?: string | null): string {
  const number = toWhatsAppNumber(raw, country);
  return number ? `tel:+${number}` : '';
}

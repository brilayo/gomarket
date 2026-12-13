/**
 * Site-wide settings. Change these in your hosting provider's environment
 * variables (e.g. Vercel > Project > Settings > Environment Variables),
 * not in the code.
 */

// The goMarket admin WhatsApp number, in international format without "+".
// TODO: set NEXT_PUBLIC_ADMIN_WHATSAPP to the real number. The fallback below
// is a placeholder and does not reach anyone.
export const ADMIN_WHATSAPP = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '2348012345678';

// Country calling code used to convert local numbers (e.g. 0801...) to the
// international format WhatsApp needs. 234 = Nigeria, 233 = Ghana, 254 = Kenya.
export const DEFAULT_COUNTRY_CODE = (process.env.NEXT_PUBLIC_DEFAULT_COUNTRY_CODE || '234').replace(/\D/g, '');

import { ALL_COUNTRIES, findCountry, type Country } from '../data/countries';

const TIMEZONE_COUNTRY: Readonly<Record<string, string>> = {
  'Africa/Kampala': 'UG',
  'Africa/Nairobi': 'KE',
  'Africa/Dar_es_Salaam': 'TZ',
  'Africa/Kigali': 'RW',
  'Africa/Bujumbura': 'BI',
  'Africa/Juba': 'SS',
  'Africa/Kinshasa': 'CD',
  'Africa/Lubumbashi': 'CD',
  'Europe/London': 'GB',
};

/**
 * Best-effort country guess without any network call: the region of the browser
 * language (e.g. "en-KE"), then the time zone, then the supplied fallback.
 */
export const detectCountryIso = (fallbackIso: string): string => {
  if (typeof navigator !== 'undefined') {
    const languages = navigator.languages.length > 0 ? navigator.languages : [navigator.language];
    for (const lang of languages) {
      const region = lang.split('-')[1]?.toUpperCase();
      if (region && findCountry(region)) {
        return region;
      }
    }
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fromZone = TIMEZONE_COUNTRY[tz];
    if (fromZone) {
      return fromZone;
    }
  } catch {
    // Intl unavailable: use the fallback.
  }
  return fallbackIso;
};

/** Strips formatting and a single leading 0 so "0700 000 000" becomes "700000000". */
export const normalizeNationalNumber = (raw: string): string =>
  raw.replace(/[^\d]/g, '').replace(/^0+/, '');

/** "+256 700 000 000" style value for submission; empty string when no number was typed. */
export const formatInternationalPhone = (country: Country, national: string): string => {
  const digits = normalizeNationalNumber(national);
  return digits.length > 0 ? `+${country.dial} ${digits}` : '';
};

export const countryOrDefault = (iso: string, fallbackIso: string): Country => {
  const found = findCountry(iso) ?? findCountry(fallbackIso) ?? ALL_COUNTRIES[0];
  return found;
};

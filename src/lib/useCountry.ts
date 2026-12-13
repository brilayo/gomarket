'use client';

import { useEffect, useState } from 'react';
import { ALL_COUNTRIES, detectCountryCode, getCountry } from './countries';

const STORAGE_KEY = 'gomarket_country';

/**
 * The buyer's chosen country ("ALL" for the whole of Africa). Remembered on
 * this device; the first visit guesses from the browser's time zone.
 */
export function useCountry(): [string, (code: string) => void] {
  const [code, setCode] = useState<string>(ALL_COUNTRIES);

  useEffect(() => {
    let initial: string | undefined;
    try {
      initial = localStorage.getItem(STORAGE_KEY) ?? undefined;
    } catch {
      // storage blocked
    }
    if (!initial || (initial !== ALL_COUNTRIES && !getCountry(initial))) initial = detectCountryCode() ?? ALL_COUNTRIES;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCode(initial);
  }, []);

  const update = (next: string) => {
    setCode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage blocked
    }
  };

  return [code, update];
}

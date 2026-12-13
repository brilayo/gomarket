'use client';

import React from 'react';
import { ALL_COUNTRIES, COUNTRIES } from '@/lib/countries';

interface Props {
  value: string;
  onChange: (code: string) => void;
  includeAll?: boolean;
  className?: string;
  id?: string;
  required?: boolean;
}

/** Dropdown of every African country, with an optional "All of Africa" choice. */
export default function CountrySelect({ value, onChange, includeAll = false, className, id, required }: Props) {
  return (
    <select id={id} value={value} required={required} onChange={(e) => onChange(e.target.value)} className={className}>
      {includeAll && <option value={ALL_COUNTRIES}>🌍 All of Africa</option>}
      {COUNTRIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.flag} {c.name}
        </option>
      ))}
    </select>
  );
}

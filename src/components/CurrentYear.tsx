'use client';

import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/** Shows the current year. Read in the browser so the page can be pre-built. */
export default function CurrentYear() {
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ''}</>;
}

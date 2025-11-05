'use client';

import { useState } from 'react';

export function useTimezone() {
  const [timezone, setTimezone] = useState<string>('');

  return {
    timezone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    setTimezone,
  };
}


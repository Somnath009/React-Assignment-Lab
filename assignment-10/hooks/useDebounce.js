import { useState, useEffect } from 'react';

/**
 * Delays updating the returned value until `delayMs` has elapsed
 * without further changes to `value`.
 */
export function useDebounce(value, delayMs = 450) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(timerId);
  }, [value, delayMs]);

  return debouncedValue;
}

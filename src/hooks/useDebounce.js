import { useEffect, useState } from 'react';

/**
 * Delays updating the returned value until `delay` milliseconds have passed
 * since the last change to `value`. Automatically cancels pending timers on
 * value updates or component unmount.
 *
 * @param {any} value - The input value to debounce.
 * @param {number} delay - Delay in milliseconds (defaults to 500ms).
 * @returns {any} The debounced value.
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timerId);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;

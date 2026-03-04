/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Animated counter hook using requestAnimationFrame.
 */
import { useEffect, useRef, useState } from 'react';

export function useAnimatedCounter(target: number, duration = 1500) {
  const [value, setValue] = useState(0);
  const prevTarget = useRef(0);

  useEffect(() => {
    const start = prevTarget.current;
    const diff = target - start;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(start + diff * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else prevTarget.current = target;
    }

    requestAnimationFrame(tick);
  }, [target, duration]);

  return value;
}

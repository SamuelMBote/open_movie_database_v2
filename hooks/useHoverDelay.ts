import { useEffect, useRef } from "react";

export default function useHoverDelay(
  callback: () => void,
  delay = 3000
) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const onMouseEnter = () => {
    timerRef.current = setTimeout(callback, delay);
  };

  const onMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return {
    onMouseEnter,
    onMouseLeave,
  };
}

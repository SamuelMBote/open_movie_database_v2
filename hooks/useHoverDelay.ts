import { useCallback, useRef, useState } from "react";

export default function useHoverDelay(
  callback: () => void,
  delay = 3000
) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const touchBlockedClick = useRef(false);

  const onMouseEnter = () => {
    timerRef.current = setTimeout(callback, delay);
  };

  const onMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!showOverlay) {
      // 1st tap: show overlay, block the synthetic click that follows
      e.preventDefault();
      touchBlockedClick.current = true;
      setShowOverlay(true);
      callback();
    }
    // 2nd tap: let the click fire normally for navigation
  }, [showOverlay, callback]);

  const blockTouchClick = useCallback(() => {
    if (touchBlockedClick.current) {
      touchBlockedClick.current = false;
      return true; // signal: this click should be blocked
    }
    return false;
  }, []);

  return {
    onMouseEnter,
    onMouseLeave,
    onTouchEnd,
    blockTouchClick,
    showOverlay,
  };
}

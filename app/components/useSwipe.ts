import { useRef, type Touch, type TouchEvent } from "react";

/** Reserve vertical gestures for scrolling the page. */
export function useSwipe(turn: (step: number) => void) {
  const origin = useRef<Touch | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      origin.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event: TouchEvent) {
      const start = origin.current;
      origin.current = null;
      if (!start) return;
      const end = event.changedTouches[0];
      const distance = start.clientX - end.clientX;
      if (Math.abs(distance) > Math.max(40, Math.abs(end.clientY - start.clientY) * 1.4)) {
        turn(distance > 0 ? 1 : -1);
      }
    },
  };
}

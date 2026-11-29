import { useEffect, useRef } from 'react';
import { Point2D } from '../types/gestures';

interface SpatialCursorProps {
  active: boolean;
  position: Point2D;
}

/**
 * Floating holographic reticle displayed when the user uses the POINTING gesture.
 * Can also trigger clicks on elements with [data-spatial-clickable="true"] when held steady.
 */
export function SpatialCursor({ active, position }: SpatialCursorProps) {
  const hoverTimerRef = useRef<number | null>(null);
  const lastTargetRef = useRef<Element | null>(null);
  const lastHitPosRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });

  useEffect(() => {
    if (!active) {
      if (hoverTimerRef.current) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      lastTargetRef.current = null;
      lastHitPosRef.current = { x: -100, y: -100 };
      return;
    }

    const x = position.x * window.innerWidth;
    const y = position.y * window.innerHeight;
    if (
      Math.abs(x - lastHitPosRef.current.x) < 6 &&
      Math.abs(y - lastHitPosRef.current.y) < 6
    ) {
      return;
    }
    lastHitPosRef.current = { x, y };
    const el = document.elementFromPoint(x, y)?.closest('[data-spatial-clickable="true"]') ?? null;

    if (el !== lastTargetRef.current) {
      if (hoverTimerRef.current) {
        window.clearTimeout(hoverTimerRef.current);
      }
      lastTargetRef.current = el;
      if (el instanceof HTMLElement) {
        hoverTimerRef.current = window.setTimeout(() => {
          el.click();
        }, 700);
      }
    }
  }, [active, position]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-50 transition-transform duration-75 will-change-transform"
      style={{
        transform: `translate3d(calc(${position.x * 100}vw - 50%), calc(${position.y * 100}vh - 50%), 0)`,
      }}
    >
      <div className="relative flex h-9 w-9 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-neon-cyan/80" />
        <div className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-[0_0_12px_#00f0ff]" />
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export interface TrueFocusProps {
  sentence?: string;
  manualMode?: boolean;
  focusStyle?: 'brackets' | 'frame';
  easing?: 'smooth' | 'spring' | 'snappy';
  order?: 'sequential' | 'reverse' | 'random';
  blurAmount?: number;
  focusScale?: number;
  unfocusedOpacity?: number;
  borderColor?: string;
  glowColor?: string;
  cornerSize?: number;
  borderWidth?: number;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  className?: string;
  wordClassName?: string;
}

interface FocusRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function TrueFocus({
  sentence = 'True Focus',
  manualMode = false,
  focusStyle = 'brackets',
  easing = 'smooth',
  order = 'sequential',
  blurAmount = 5,
  focusScale = 1,
  unfocusedOpacity = 1,
  borderColor = '#5227FF',
  glowColor = 'rgba(82, 39, 255, 0.55)',
  cornerSize = 16,
  borderWidth = 3,
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  className = '',
  wordClassName = '',
}: TrueFocusProps) {
  const words = sentence.split(' ').filter(Boolean);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [focusRect, setFocusRect] = useState<FocusRect>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (manualMode || words.length <= 1) return;

    const intervalMs = Math.max(250, (animationDuration + pauseBetweenAnimations) * 1000);
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => {
        if (order === 'reverse') {
          return (prev - 1 + words.length) % words.length;
        }
        if (order === 'random') {
          let next = Math.floor(Math.random() * words.length);
          if (next === prev) next = (prev + 1) % words.length;
          return next;
        }
        return (prev + 1) % words.length;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length, order]);

  useEffect(() => {
    const updateRect = () => {
      if (currentIndex === null || currentIndex < 0) return;
      const activeEl = wordRefs.current[currentIndex];
      const containerEl = containerRef.current;
      if (!activeEl || !containerEl) return;

      const parentRect = containerEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      setFocusRect({
        x: activeRect.left - parentRect.left,
        y: activeRect.top - parentRect.top,
        width: activeRect.width,
        height: activeRect.height,
      });
    };

    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, [currentIndex, words.length, sentence]);

  const handleMouseEnter = (index: number) => {
    if (!manualMode) return;
    setLastActiveIndex(index);
    setCurrentIndex(index);
  };

  const handleMouseLeave = () => {
    if (!manualMode || lastActiveIndex === null) return;
    setCurrentIndex(lastActiveIndex);
  };

  const frameTransition =
    easing === 'spring'
      ? { type: 'spring' as const, stiffness: 260, damping: 24 }
      : easing === 'snappy'
      ? { duration: animationDuration, ease: [0.22, 1, 0.36, 1] as const }
      : { duration: animationDuration, ease: 'easeInOut' as const };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 select-none ${className}`}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={`${index}-${word}`}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            className={`relative inline-block transition-[filter,opacity,transform] will-change-[filter,transform] ${
              manualMode ? 'cursor-pointer' : 'cursor-default'
            } ${wordClassName}`}
            style={{
              filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
              opacity: isActive ? 1 : unfocusedOpacity,
              transform: isActive ? `scale(${focusScale})` : 'scale(1)',
              transitionDuration: `${animationDuration}s`,
            }}
          >
            {word}
          </span>
        );
      })}

      {/* Animated corner bracket reticle / frame */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 box-border"
        animate={{
          x: focusRect.x - 6,
          y: focusRect.y - 4,
          width: focusRect.width + 12,
          height: focusRect.height + 8,
          opacity: currentIndex >= 0 && focusRect.width > 0 ? 1 : 0,
        }}
        transition={frameTransition}
        style={
          focusStyle === 'frame'
            ? {
                border: `${borderWidth}px solid ${borderColor}`,
                borderRadius: 6,
                boxShadow: `0 0 12px ${glowColor}`,
              }
            : undefined
        }
      >
        {focusStyle === 'brackets' && (
          <>
            <span
              className="absolute -left-1 -top-1 rounded-tl-[3px]"
              style={{
                width: cornerSize,
                height: cornerSize,
                borderLeft: `${borderWidth}px solid ${borderColor}`,
                borderTop: `${borderWidth}px solid ${borderColor}`,
                filter: `drop-shadow(0 0 5px ${glowColor})`,
              }}
            />
            <span
              className="absolute -right-1 -top-1 rounded-tr-[3px]"
              style={{
                width: cornerSize,
                height: cornerSize,
                borderRight: `${borderWidth}px solid ${borderColor}`,
                borderTop: `${borderWidth}px solid ${borderColor}`,
                filter: `drop-shadow(0 0 5px ${glowColor})`,
              }}
            />
            <span
              className="absolute -bottom-1 -left-1 rounded-bl-[3px]"
              style={{
                width: cornerSize,
                height: cornerSize,
                borderLeft: `${borderWidth}px solid ${borderColor}`,
                borderBottom: `${borderWidth}px solid ${borderColor}`,
                filter: `drop-shadow(0 0 5px ${glowColor})`,
              }}
            />
            <span
              className="absolute -bottom-1 -right-1 rounded-br-[3px]"
              style={{
                width: cornerSize,
                height: cornerSize,
                borderRight: `${borderWidth}px solid ${borderColor}`,
                borderBottom: `${borderWidth}px solid ${borderColor}`,
                filter: `drop-shadow(0 0 5px ${glowColor})`,
              }}
            />
          </>
        )}
      </motion.div>
    </div>
  );
}

export default TrueFocus;

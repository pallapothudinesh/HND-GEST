import { ReactNode, useCallback, useEffect, useState } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';

export type CircularTextHoverMode = 'slowDown' | 'speedUp' | 'pause' | 'goBonkers';
export type CircularTextDirection = 'clockwise' | 'counterclockwise';

export interface CircularTextProps {
  text: string;
  spinDuration?: number;
  onHover?: CircularTextHoverMode;
  direction?: CircularTextDirection;
  size?: number;
  fontSize?: number;
  draggable?: boolean;
  hoverTilt?: number;
  className?: string;
  onClick?: () => void;
  centerContent?: ReactNode;
}

const getRotationTransition = (
  duration: number,
  from: number,
  targetDelta: number,
  loop = true
) => ({
  from,
  to: from + targetDelta,
  ease: 'linear' as const,
  duration,
  type: 'tween' as const,
  repeat: loop ? Infinity : 0,
});

export function CircularText({
  text,
  spinDuration = 20,
  onHover = 'speedUp',
  direction = 'clockwise',
  size = 200,
  fontSize = 24,
  draggable = false,
  hoverTilt = 0,
  className = '',
  onClick,
  centerContent,
}: CircularTextProps) {
  const letters = Array.from(text);
  const controls = useAnimation();
  const rotation = useMotionValue(0);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const dirSign = direction === 'counterclockwise' ? -1 : 1;
  const radius = Math.max(24, size / 2 - fontSize * 0.9);

  const startSpin = useCallback(
    (duration: number, scale = 1) => {
      const start = rotation.get();
      controls.start({
        rotate: start + 360 * dirSign,
        scale,
        transition: {
          rotate: getRotationTransition(duration, start, 360 * dirSign),
          scale: { type: 'spring', damping: 20, stiffness: 300 },
        },
      });
    },
    [controls, dirSign, rotation]
  );

  useEffect(() => {
    startSpin(spinDuration, 1);
    return () => {
      controls.stop();
    };
  }, [spinDuration, text, direction, onHover, startSpin, controls]);

  const handleHoverStart = () => {
    setIsHovered(true);
    const start = rotation.get();
    if (!onHover) return;

    switch (onHover) {
      case 'slowDown':
        controls.start({
          rotate: start + 360 * dirSign,
          scale: 1,
          transition: {
            rotate: getRotationTransition(spinDuration * 2, start, 360 * dirSign),
            scale: { type: 'spring', damping: 20, stiffness: 300 },
          },
        });
        break;
      case 'speedUp':
        controls.start({
          rotate: start + 360 * dirSign,
          scale: 1.04,
          transition: {
            rotate: getRotationTransition(Math.max(1.5, spinDuration / 4), start, 360 * dirSign),
            scale: { type: 'spring', damping: 20, stiffness: 300 },
          },
        });
        break;
      case 'pause':
        controls.start({
          rotate: start,
          scale: 1,
          transition: {
            rotate: { type: 'spring', damping: 22, stiffness: 280 },
            scale: { type: 'spring', damping: 20, stiffness: 300 },
          },
        });
        break;
      case 'goBonkers':
        controls.start({
          rotate: start + 360 * dirSign,
          scale: 0.85,
          transition: {
            rotate: getRotationTransition(Math.max(0.6, spinDuration / 20), start, 360 * dirSign),
            scale: { type: 'spring', damping: 20, stiffness: 300 },
          },
        });
        break;
    }
  };

  const handleHoverEnd = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
    startSpin(spinDuration, 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hoverTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * hoverTilt,
      ry: nx * hoverTilt,
    });
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 600,
      }}
      onPointerMove={handlePointerMove}
      onClick={onClick}
    >
      {/* Interactive 3D tilt wrapper */}
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle outer orbital ring hairline matching HND GEST aesthetic */}
        <div
          className={`pointer-events-none absolute inset-1 rounded-full border transition-colors duration-300 ${
            isHovered ? 'border-cyan-400/50 shadow-[0_0_24px_rgba(56,189,248,0.2)]' : 'border-white/10'
          }`}
        />

        {/* Rotating + optionally draggable character ring */}
        <motion.div
          className={`relative flex h-full w-full items-center justify-center font-display font-bold tracking-wider will-change-transform ${
            draggable ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
          style={{ rotate: rotation }}
          initial={{ rotate: 0 }}
          animate={controls}
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
          drag={draggable}
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          dragElastic={0.22}
          whileTap={draggable ? { scale: 0.96 } : undefined}
        >
          {letters.map((letter, i) => {
            const angleDeg = (360 / letters.length) * i;
            return (
              <span
                key={`${i}-${letter}`}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 inline-block origin-center text-center leading-none"
                style={{
                  fontSize,
                  transform: `translate(-50%, -50%) rotate(${angleDeg}deg) translateY(-${radius}px)`,
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            );
          })}
        </motion.div>

        {/* Optional centered reticle / emblem */}
        {centerContent && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {centerContent}
          </div>
        )}
      </div>
    </div>
  );
}

export default CircularText;

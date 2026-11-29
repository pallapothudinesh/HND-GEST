import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
  message?: string;
}

export function LoadingScreen({
  visible,
  message = 'INITIALIZING 3D ENVIRONMENT',
}: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#05070c]/70 backdrop-blur-md"
        >
          <div className="glass-panel-strong flex flex-col items-center rounded-3xl px-9 py-7 text-center">
            <div className="relative h-14 w-14">
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-400/20 border-t-neon-cyan" />
              <div className="absolute inset-2 animate-spin rounded-full border-2 border-indigo-400/20 border-b-indigo-400 [animation-direction:reverse]" />
              <div className="absolute inset-[18px] rounded-full bg-neon-cyan/25 shadow-[0_0_14px_rgba(0,240,255,0.4)]" />
            </div>
            <div className="mt-4 font-display text-sm font-bold tracking-[0.28em] text-white">
              HND GEST
            </div>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.2em] text-neon-cyan uppercase">
              {message}
            </p>
            <div className="mt-3 h-0.5 w-36 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

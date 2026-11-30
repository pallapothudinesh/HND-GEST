import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Car,
  Compass,
  Cpu,
  Hand,
  Orbit,
  Satellite,
  Wrench,
} from 'lucide-react';
import { WORLDS } from '../data/worldsData';
import { WorldId } from '../types/worlds';
import { useTheme } from '../context/ThemeContext';
import CircularText from './CircularText';
import { HndGestLogo } from './HndGestLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface LandingScreenProps {
  onStartExperience: () => void;
  onStartMouseOnly: () => void;
  onExploreWorlds?: () => void;
  onSelectLabFromLanding?: (worldId: WorldId) => void;
}

function getLabIcon(id: WorldId) {
  switch (id) {
    case 'automotive':
      return Car;
    case 'engineering':
    case 'jet_engine':
      return Wrench;
    case 'laptop':
      return Cpu;
    case 'satellite':
      return Satellite;
    default:
      return Orbit;
  }
}

export function LandingScreen({
  onStartExperience,
  onStartMouseOnly,
  onExploreWorlds,
  onSelectLabFromLanding,
}: LandingScreenProps) {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-30 flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-12 sm:pb-14 pointer-events-none"
    >
      {/* Subtle directional backdrop scrim so the center/right 3D showcase stays huge & unobstructed */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? 'bg-gradient-to-r from-[#f4f6fa]/90 via-[#f4f6fa]/45 to-transparent'
            : 'bg-gradient-to-r from-[#05070c]/90 via-[#05070c]/42 to-transparent'
        }`}
      />

      {/* 1. SLIM TOP NAVIGATION BAR */}
      <header className="pointer-events-auto relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 glass-panel rounded-full px-4 py-2">
        <div className="flex items-center gap-2.5">
          <HndGestLogo size="sm" />
          <span className="font-display text-xs sm:text-sm font-bold tracking-[0.24em] text-white">
            HND GEST
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 font-display text-[10px] tracking-[0.2em] text-slate-300 uppercase">
          <button onClick={onStartMouseOnly} className="text-white transition hover:text-neon-cyan">
            Home
          </button>
          <button onClick={onStartMouseOnly} className="transition hover:text-neon-cyan">
            Explore
          </button>
          <button
            onClick={onExploreWorlds ?? onStartMouseOnly}
            className="transition hover:text-neon-cyan"
          >
            Labs
          </button>
          <button onClick={onStartExperience} className="transition hover:text-neon-cyan">
            About
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden lg:flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-300">
            <span className="flex items-center gap-1.5">
              <Hand className="h-3 w-3 text-neon-cyan" />
              TRACKING: STANDBY
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span className="flex items-center gap-1.5">
              <Camera className="h-3 w-3 text-slate-400" />
              CAM: READY
            </span>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      {/* 2. SPACIOUS EDITORIAL HERO (LEFT) + CENTER/RIGHT 3D VISUAL SHOWCASE */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl items-center justify-between gap-6">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="pointer-events-auto max-w-xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-[10px] tracking-[0.22em] text-neon-cyan uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff]" />
            SPATIAL 3D LABORATORY
          </div>

          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[0.12em] text-white leading-none">
            HND GEST
          </h1>

          <p className="mt-3 font-display text-sm sm:text-lg font-semibold tracking-[0.16em] text-neon-cyan uppercase">
            EXPLORE THE DIGITAL WORLD WITH YOUR HANDS.
          </p>

          <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-slate-300">
            Interact with immersive 3D objects, explore advanced machinery and control
            virtual environments using real-time hand gestures.
          </p>

          {/* Primary Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onStartExperience}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-7 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-slate-950 shadow-[0_10px_32px_rgba(56,189,248,0.28)] transition-all hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Camera className="h-4 w-4" />
              <span>LAUNCH EXPERIENCE</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onExploreWorlds ?? onStartMouseOnly}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-display text-xs font-semibold tracking-[0.16em] text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
            >
              <Compass className="h-4 w-4 text-neon-cyan" />
              <span>EXPLORE LABS</span>
            </button>
          </div>
        </motion.section>

        {/* Interactive Orbital CircularText Emblem in Hero Section (keeps center 3D showcase clear) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="pointer-events-auto hidden lg:flex self-end pb-2"
        >
          <CircularText
            text=" EXPLORE 3D WORLD HERE •"
            onHover="speedUp"
            direction="clockwise"
            spinDuration={20}
            size={184}
            fontSize={13}
            draggable
            hoverTilt={20}
            onClick={onExploreWorlds ?? onStartMouseOnly}
            className="glass-panel rounded-full text-cyan-100 hover:text-neon-cyan"
            centerContent={
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-500/10 backdrop-blur-md">
                <Compass className="h-5 w-5 text-neon-cyan" />
                <span className="mt-1 font-mono text-[8px] tracking-[0.18em] text-white">
                  ENTER
                </span>
              </div>
            }
          />
        </motion.div>
      </div>

      {/* 3. BOTTOM INTERACTIVE LAB PREVIEW STRIP */}
      <div className="pointer-events-auto relative z-20 mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {WORLDS.map((world) => {
            const Icon = getLabIcon(world.id);
            return (
              <button
                key={world.id}
                onClick={() =>
                  onSelectLabFromLanding
                    ? onSelectLabFromLanding(world.id)
                    : onStartMouseOnly()
                }
                className="group glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-400/45"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:border-cyan-400/40">
                  <Icon className="h-4 w-4" style={{ color: world.accentColor }} />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-[10px] font-bold tracking-[0.12em] text-white">
                    {world.name.replace(' LAB', '')}
                  </div>
                  <div className="truncate font-mono text-[9px] text-slate-400">
                    {world.shortLabel}
                  </div>
                </div>
              </button>
            );
          })}

          <button
            onClick={() =>
              onSelectLabFromLanding
                ? onSelectLabFromLanding('universe')
                : onStartMouseOnly()
            }
            className="group glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-400/45"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:border-cyan-400/40">
              <Orbit className="h-4 w-4 text-neon-cyan" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-[10px] font-bold tracking-[0.12em] text-white">
                UNIVERSE
              </div>
              <div className="truncate font-mono text-[9px] text-slate-400">
                00 // COSMOS
              </div>
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

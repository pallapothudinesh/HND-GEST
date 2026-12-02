import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Car,
  Compass,
  Hand,
  Orbit,
  Satellite,
  Sparkles,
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

const TITLE_CHARS = Array.from('HND GEST');
const HERO_WORDS: Array<{ text: string; glow?: boolean }> = [
  { text: 'EXPLORE' },
  { text: 'THE' },
  { text: 'DIGITAL', glow: true },
  { text: 'WORLD', glow: true },
  { text: 'WITH' },
  { text: 'YOUR' },
  { text: 'HANDS.', glow: true },
];
const SUBTITLE_WORDS = Array.from(
  'Experience the future of interactive 3D technology.'.split(' ')
);

function getLabIcon(id: WorldId) {
  switch (id) {
    case 'automotive':
      return Car;
    case 'jet_engine':
      return Wrench;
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
      {/* Cyber Blue + Deep Black atmospheric scrim & subtle cyber perspective grid */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? 'bg-gradient-to-r from-[#f4f6fa]/92 via-[#f4f6fa]/52 to-transparent'
            : 'bg-gradient-to-r from-[#03060d]/95 via-[#070d1a]/62 to-transparent'
        }`}
      />
      {!isLight && (
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 22% 45%, rgba(0, 210, 255, 0.14), transparent 46%), linear-gradient(to right, rgba(14, 165, 233, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 165, 233, 0.05) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 48px 48px, 48px 48px',
          }}
        />
      )}

      {/* 1. FUTURISTIC GLASS NAVIGATION BAR */}
      <header className="pointer-events-auto relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 glass-panel rounded-full px-4 py-2 border-sky-400/20 shadow-[0_0_28px_rgba(14,165,233,0.12)]">
        <div className="flex items-center gap-2.5">
          <HndGestLogo size="sm" />
          <span className="font-display text-xs sm:text-sm font-bold tracking-[0.24em] text-white">
            HND GEST
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 font-display text-[10px] tracking-[0.2em] text-slate-300 uppercase">
          <button onClick={onStartMouseOnly} className="text-sky-300 transition hover:text-cyan-200">
            Home
          </button>
          <button onClick={onStartMouseOnly} className="transition hover:text-sky-300">
            Explore
          </button>
          <button
            onClick={onExploreWorlds ?? onStartMouseOnly}
            className="transition hover:text-sky-300"
          >
            Labs
          </button>
          <button onClick={onStartExperience} className="transition hover:text-sky-300">
            About
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden lg:flex items-center gap-3 rounded-full border border-sky-400/20 bg-sky-500/[0.06] px-3 py-1 font-mono text-[10px] text-slate-300">
            <span className="flex items-center gap-1.5">
              <Hand className="h-3 w-3 text-sky-400" />
              TRACKING: STANDBY
            </span>
            <span className="h-3 w-px bg-sky-400/20" />
            <span className="flex items-center gap-1.5">
              <Camera className="h-3 w-3 text-slate-400" />
              CAM: READY
            </span>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      {/* 2. ANIMATED HERO TYPOGRAPHY STAGE + CENTER/RIGHT 3D SHOWCASE */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl items-center justify-between gap-6">
        <section className="pointer-events-auto max-w-2xl">
          {/* Eyebrow Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 font-mono text-[10px] tracking-[0.22em] text-sky-300 uppercase backdrop-blur-md shadow-[0_0_20px_rgba(14,165,233,0.16)]"
          >
            <Sparkles className="h-3 w-3 text-cyan-300" />
            <span>CYBER-SPATIAL 3D LABORATORY</span>
          </motion.div>

          {/* Animated Character-by-Character HND GEST Heading */}
          <h1
            aria-label="HND GEST"
            className="mt-4 flex flex-wrap items-baseline font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.14em] leading-none"
          >
            {TITLE_CHARS.map((char, idx) => (
              <span key={`${idx}-${char}`} className="inline-block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block will-change-transform ${
                    idx >= 4
                      ? 'bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(0,210,255,0.35)]'
                      : 'text-white'
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Animated Word-by-Word Hero Headline with Subtle Glowing Keywords */}
          <h2 className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 font-display text-base sm:text-xl lg:text-2xl font-bold tracking-[0.14em] leading-snug uppercase">
            {HERO_WORDS.map((word, idx) => (
              <span key={`${idx}-${word.text}`} className="inline-block overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.52,
                    delay: 0.24 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block will-change-transform ${
                    word.glow
                      ? 'text-cyan-300 drop-shadow-[0_0_14px_rgba(0,210,255,0.45)]'
                      : 'text-slate-100'
                  }`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h2>

          {/* Animated Word Reveal Subtitle */}
          <p className="mt-3 flex flex-wrap gap-x-1.5 font-sans text-sm sm:text-base font-medium tracking-wide text-sky-200/90">
            {SUBTITLE_WORDS.map((word, idx) => (
              <motion.span
                key={`${idx}-${word}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.56 + idx * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            ))}
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.85 }}
            className="mt-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-slate-400"
          >
            Inspect photorealistic vehicles, aerospace turbofan propulsion and orbital spacecraft in real time using local webcam hand gestures.
          </motion.p>

          {/* Primary Hero Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.72 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={onStartExperience}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 px-7 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-slate-950 shadow-[0_0_28px_rgba(0,210,255,0.34)] transition-all hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Camera className="h-4 w-4" />
              <span>LAUNCH EXPERIENCE</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onExploreWorlds ?? onStartMouseOnly}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-400/35 bg-[#070d1a]/75 px-6 py-3.5 font-display text-xs font-semibold tracking-[0.16em] text-sky-100 backdrop-blur-md transition hover:border-cyan-300/70 hover:bg-sky-500/15 hover:shadow-[0_0_20px_rgba(14,165,233,0.2)]"
            >
              <Compass className="h-4 w-4 text-sky-400" />
              <span>EXPLORE LABS</span>
            </button>
          </motion.div>
        </section>

        {/* Interactive Orbital CircularText Emblem in Hero Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.25 }}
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
            className="glass-panel rounded-full text-sky-100 hover:text-cyan-300 border-sky-400/25 shadow-[0_0_28px_rgba(14,165,233,0.16)]"
            centerContent={
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 backdrop-blur-md">
                <Compass className="h-5 w-5 text-sky-300" />
                <span className="mt-1 font-mono text-[8px] tracking-[0.18em] text-white">
                  ENTER
                </span>
              </div>
            }
          />
        </motion.div>
      </div>

      {/* 3. BOTTOM INTERACTIVE CYBER-BLUE LAB CARDS */}
      <div className="pointer-events-auto relative z-20 mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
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
                className="group glass-panel relative overflow-hidden flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/55 hover:shadow-[0_10px_28px_rgba(14,165,233,0.16)]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/[0.07] transition group-hover:border-sky-400/50">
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
            className="group glass-panel relative overflow-hidden flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/55 hover:shadow-[0_10px_28px_rgba(14,165,233,0.16)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/[0.07] transition group-hover:border-sky-400/50">
              <Orbit className="h-4 w-4 text-sky-400" />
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

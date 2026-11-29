import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  Cpu,
  Orbit,
  Satellite,
  Wrench,
  X,
} from 'lucide-react';
import { WORLDS } from '../data/worldsData';
import { WorldId } from '../types/worlds';

interface WorldHubOverlayProps {
  visible: boolean;
  activeWorld: WorldId;
  onSelectWorld: (worldId: WorldId) => void;
  onClose: () => void;
}

function getWorldIcon(id: WorldId) {
  switch (id) {
    case 'automotive':
      return Car;
    case 'engineering':
    case 'jet_engine':
      return Wrench;
    case 'satellite':
      return Satellite;
    case 'laptop':
      return Cpu;
    default:
      return Orbit;
  }
}

function LabBlueprintPreview({ id, accent }: { id: WorldId; accent: string }) {
  const Icon = getWorldIcon(id);
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070b13]">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Radial ambient glow */}
      <div
        className="absolute -right-8 -top-8 h-36 w-36 rounded-full blur-2xl opacity-30 transition-opacity duration-300 group-hover:opacity-55"
        style={{ backgroundColor: accent }}
      />
      {/* Orbital blueprint rings + central emblem */}
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className="absolute h-24 w-24 rounded-full border border-dashed opacity-25 transition-transform duration-500 group-hover:scale-110"
          style={{ borderColor: accent }}
        />
        <div
          className="absolute h-16 w-16 rounded-full border opacity-35"
          style={{ borderColor: accent }}
        />
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md">
          <Icon className="h-5 w-5" style={{ color: accent }} />
        </div>
      </div>
    </div>
  );
}

export function WorldHubOverlay({
  visible,
  activeWorld,
  onSelectWorld,
  onClose,
}: WorldHubOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#05070c]/80 p-4 sm:p-6 backdrop-blur-lg"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.26em] text-neon-cyan uppercase">
                  HND GEST // INTERACTIVE LAB EXPLORER
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-[0.16em] text-white">
                  SELECT 3D ENVIRONMENT
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Lab Explorer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large Visual Lab Cards Grid */}
            <div className="mt-5 grid grid-cols-1 gap-4 overflow-y-auto pr-1 md:grid-cols-2 lg:grid-cols-3">
              {WORLDS.map((world) => {
                const isActive = activeWorld === world.id;
                return (
                  <div
                    key={world.id}
                    onClick={() => onSelectWorld(world.id)}
                    className={`group cursor-pointer flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_28px_rgba(56,189,248,0.18)]'
                        : 'border-white/10 bg-white/[0.02] hover:border-cyan-400/45 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div>
                      <LabBlueprintPreview id={world.id} accent={world.accentColor} />

                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] tracking-[0.2em]"
                          style={{ color: world.accentColor }}
                        >
                          {world.shortLabel}
                        </span>
                        {isActive && (
                          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-2 py-0.5 font-mono text-[9px] text-cyan-200">
                            ACTIVE
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1 font-display text-base font-bold tracking-[0.14em] text-white">
                        {world.name}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {world.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-[9px] tracking-wider text-slate-400">
                        {world.tagline}
                      </span>
                      <span className="inline-flex items-center gap-1 font-display text-[10px] font-semibold tracking-[0.16em] text-neon-cyan transition-transform group-hover:translate-x-0.5">
                        ENTER
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Cosmic Universe Card */}
              <div
                onClick={() => onSelectWorld('universe')}
                className={`group cursor-pointer flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                  activeWorld === 'universe'
                    ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_28px_rgba(56,189,248,0.18)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-cyan-400/45 hover:bg-white/[0.04]'
                }`}
              >
                <div>
                  <LabBlueprintPreview id="universe" accent="#38bdf8" />

                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-neon-cyan">
                      00 // COSMIC HUB
                    </span>
                    {activeWorld === 'universe' && (
                      <span className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-2 py-0.5 font-mono text-[9px] text-cyan-200">
                        ACTIVE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1 font-display text-base font-bold tracking-[0.14em] text-white">
                    COSMIC UNIVERSE
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    Explore interactive planetary systems, reactive particle formations, and the central spatial energy sphere.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[9px] tracking-wider text-slate-400">
                    PLANETS & PARTICLES
                  </span>
                  <span className="inline-flex items-center gap-1 font-display text-[10px] font-semibold tracking-[0.16em] text-neon-cyan transition-transform group-hover:translate-x-0.5">
                    ENTER
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

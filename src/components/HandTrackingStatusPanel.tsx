import { memo } from 'react';
import { Activity, Camera, Hand, HelpCircle, Radio, RotateCcw } from 'lucide-react';
import { CameraStatus, HandTrackingState } from '../types/gestures';

interface HandTrackingStatusPanelProps {
  cameraStatus: CameraStatus;
  isModelLoading: boolean;
  modelError: string | null;
  handState: HandTrackingState;
  onToggleGuide?: () => void;
  onReset?: () => void;
}

export const HandTrackingStatusPanel = memo(function HandTrackingStatusPanel({
  cameraStatus,
  isModelLoading,
  modelError,
  handState,
  onToggleGuide,
  onReset,
}: HandTrackingStatusPanelProps) {
  const camActive = cameraStatus === 'active';
  const trackingActive = camActive && !isModelLoading && !modelError;
  const handsCount = handState.detectedHands;
  const confPct = Math.round((handState.confidence || 0) * 100);

  const camLabel =
    cameraStatus === 'active'
      ? 'ACTIVE'
      : cameraStatus === 'requesting'
      ? 'REQUESTING'
      : cameraStatus === 'denied'
      ? 'DENIED'
      : cameraStatus === 'unavailable'
      ? 'UNAVAILABLE'
      : cameraStatus === 'error'
      ? 'ERROR'
      : 'OFFLINE';

  const trackingLabel = modelError
    ? 'UNAVAILABLE'
    : isModelLoading
    ? 'INITIALIZING'
    : trackingActive
    ? handsCount > 0
      ? 'LOCKED'
      : 'SCANNING'
    : 'STANDBY';

  const interactionText = !camActive
    ? 'Mouse / Touch Orbit'
    : handState.gesture === 'TWO_HANDS'
    ? `Explode / Scale (${Math.round(handState.explosionProgress * 100)}%)`
    : handState.gesture === 'CLOSED_FIST'
    ? 'Pose Locked'
    : handState.gesture === 'PINCH'
    ? 'Precision Pan & Grab'
    : handState.gesture === 'OPEN_PALM'
    ? '360° Orbit & Expand'
    : handState.gesture === 'POINTING'
    ? 'Spatial Cursor Active'
    : handState.gesture === 'THUMBS_UP'
    ? 'Reset Triggered'
    : 'Awaiting Hand Input';

  return (
    <aside
      aria-label="Hand Tracking Telemetry"
      className="pointer-events-auto fixed right-4 top-20 z-20 hidden md:block w-60 glass-panel rounded-2xl p-3.5"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <Radio
            className={`h-3 w-3 ${
              trackingActive
                ? handsCount > 0
                  ? 'text-neon-cyan animate-pulse'
                  : 'text-emerald-400'
                : 'text-slate-500'
            }`}
          />
          <span className="font-display text-[9px] font-bold tracking-[0.2em] text-white">
            INTERACTION & VISION
          </span>
        </div>
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            trackingActive
              ? handsCount > 0
                ? 'bg-neon-cyan shadow-[0_0_8px_#00f0ff]'
                : 'bg-emerald-400'
              : 'bg-slate-500'
          }`}
        />
      </div>

      <div className="mt-2.5 space-y-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Camera className="h-3 w-3" />
            CAMERA
          </span>
          <span className={camActive ? 'text-emerald-400 font-semibold' : 'text-slate-400'}>
            {camLabel}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Activity className="h-3 w-3" />
            TRACKING
          </span>
          <span
            className={
              trackingActive
                ? handsCount > 0
                  ? 'text-neon-cyan font-semibold'
                  : 'text-sky-300'
                : 'text-slate-400'
            }
          >
            {trackingLabel}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Hand className="h-3 w-3" />
            HANDS
          </span>
          <span className="text-white font-semibold">{handsCount}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">GESTURE</span>
          <span className="truncate text-right font-semibold text-neon-cyan">
            {handState.gestureLabel}
          </span>
        </div>

        {handsCount > 0 && confPct > 0 && (
          <div className="pt-0.5">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span>CONFIDENCE</span>
              <span className="text-cyan-200">{confPct}%</span>
            </div>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-150"
                style={{ width: `${Math.min(100, Math.max(0, confPct))}%` }}
              />
            </div>
          </div>
        )}

        <div className="border-t border-white/10 pt-2 text-[9px] text-slate-300">
          <span className="text-slate-400">STATE: </span>
          <span className="text-cyan-100">{interactionText}</span>
        </div>
      </div>

      {/* Quick Right-Panel Controls */}
      {(onToggleGuide || onReset) && (
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
          {onToggleGuide && (
            <button
              onClick={onToggleGuide}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] py-1.5 font-mono text-[9px] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <HelpCircle className="h-3 w-3 text-neon-cyan" />
              <span>GESTURES</span>
            </button>
          )}
          {onReset && (
            <button
              onClick={onReset}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] py-1.5 font-mono text-[9px] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <RotateCcw className="h-3 w-3 text-neon-cyan" />
              <span>RESET</span>
            </button>
          )}
        </div>
      )}
    </aside>
  );
});

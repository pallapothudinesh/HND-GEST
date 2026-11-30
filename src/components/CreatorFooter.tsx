import TrueFocus from './TrueFocus';

export function CreatorFooter() {
  return (
    <footer className="pointer-events-none fixed bottom-2.5 left-1/2 z-40 -translate-x-1/2">
      <div className="rounded-full border border-white/10 bg-[#05070c]/65 px-4 py-1 backdrop-blur-md">
        <TrueFocus
          sentence="CREATED BY DINESH"
          manualMode={false}
          focusStyle="brackets"
          easing="smooth"
          order="sequential"
          blurAmount={5}
          focusScale={1}
          unfocusedOpacity={1}
          borderColor="#5227FF"
          cornerSize={16}
          borderWidth={3}
          animationDuration={0.5}
          pauseBetweenAnimations={1}
          wordClassName="font-display text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-white whitespace-nowrap"
        />
      </div>
    </footer>
  );
}

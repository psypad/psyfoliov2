import type { CSSProperties } from 'react';

const orange = '#FF5A36';

const bracket = (pos: CSSProperties): CSSProperties => ({
  position: 'absolute',
  width: 28,
  height: 28,
  ...pos,
});

/** Fixed viewport HUD — four quiet corner brackets framing the screen. */
export default function HudOverlay() {
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
      {/* corner brackets */}
      <span style={bracket({ top: 0, left: 0, borderTop: `2px solid ${orange}`, borderLeft: `2px solid ${orange}`, opacity: 0.55 })} />
      <span style={bracket({ top: 0, right: 0, borderTop: `2px solid ${orange}`, borderRight: `2px solid ${orange}`, opacity: 0.55 })} />
      <span style={bracket({ bottom: 0, left: 0, borderBottom: `2px solid ${orange}`, borderLeft: `2px solid ${orange}`, opacity: 0.55 })} />
      <span style={bracket({ bottom: 0, right: 0, borderBottom: `2px solid ${orange}`, borderRight: `2px solid ${orange}`, opacity: 0.55 })} />
    </div>
  );
}

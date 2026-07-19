import type { CSSProperties } from 'react';

const orange = '#FF5A36';

const bracket = (pos: CSSProperties): CSSProperties => ({
  position: 'absolute',
  width: 28,
  height: 28,
  ...pos,
});

/** Fixed viewport HUD — corner brackets, edge lines and side accents. */
export default function HudOverlay() {
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
      {/* horizontal edge lines */}
      <span style={{ position: 'absolute', top: 0, left: 0, width: '38%', height: 2, background: orange, opacity: 0.7 }} />
      <span style={{ position: 'absolute', top: 0, right: 0, width: '38%', height: 2, background: orange, opacity: 0.7 }} />
      <span style={{ position: 'absolute', bottom: 0, left: 0, width: '38%', height: 2, background: orange, opacity: 0.7 }} />
      <span style={{ position: 'absolute', bottom: 0, right: 0, width: '38%', height: 2, background: orange, opacity: 0.7 }} />
      {/* corner brackets */}
      <span style={bracket({ top: 0, left: 0, borderTop: `2px solid ${orange}`, borderLeft: `2px solid ${orange}` })} />
      <span style={bracket({ top: 0, right: 0, borderTop: `2px solid ${orange}`, borderRight: `2px solid ${orange}` })} />
      <span style={bracket({ bottom: 0, left: 0, borderBottom: `2px solid ${orange}`, borderLeft: `2px solid ${orange}` })} />
      <span style={bracket({ bottom: 0, right: 0, borderBottom: `2px solid ${orange}`, borderRight: `2px solid ${orange}` })} />
      {/* side accents */}
      <span style={{ position: 'absolute', top: '50%', left: 0, width: 3, height: 48, background: orange, transform: 'translateY(-50%)', opacity: 0.9 }} />
      <span style={{ position: 'absolute', top: '50%', right: 0, width: 3, height: 48, background: orange, transform: 'translateY(-50%)', opacity: 0.9 }} />
    </div>
  );
}

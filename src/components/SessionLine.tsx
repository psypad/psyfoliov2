import { site } from '../config';

interface SessionLineProps {
  /** Left-hand text, e.g. "> module 02 // 04 RECORDS SHOWN". */
  left: React.ReactNode;
  maxWidth?: number;
}

/** Bottom session/status line shared by the module pages. */
export default function SessionLine({ left, maxWidth = 1440 }: SessionLineProps) {
  return (
    <div style={{ position: 'relative', zIndex: 1, borderTop: '1px solid #2A2D32' }}>
      <div
        className="session-line"
        style={{
          maxWidth,
          margin: '0 auto',
          padding: '18px 56px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          letterSpacing: '0.08em',
          color: '#9CA0A8',
        }}
      >
        <span>{left}</span>
        <span>{site.version} // © 2026 psypad.sys</span>
      </div>
    </div>
  );
}

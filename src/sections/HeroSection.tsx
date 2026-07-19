import { useEffect, useState, type CSSProperties } from 'react';
import { site } from '../config';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

const BOOT_SEGMENTS = 12;
const bootLabels: Array<[number, number, string]> = [
  [0, 25, 'MOUNTING FILESYSTEM...'],
  [25, 50, 'RESOLVING SYSTEM.USER...'],
  [50, 75, 'LOADING MODULES...'],
  [75, 99, 'INITIALIZING RENDER...'],
  [99, 101, 'STATUS: ONLINE'],
];

const tickerText =
  'INGENIARIUS MACHINARUM  ·  AVAILABLE FOR WORK  ·  FULL STACK ENGINEER  ·  OPEN SOURCE CONTRIBUTOR  ·  PSYPAD.SYS  ·  BUILDING AT THE EDGE  ·    ';

const networkIconProps = {
  width: 14,
  height: 14,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'square' as const,
};

function BootStrip() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let fadeTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;
    const progressTimer = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 7);
        if (next >= 100) {
          clearInterval(progressTimer);
          fadeTimer = setTimeout(() => {
            setFading(true);
            hideTimer = setTimeout(() => setHidden(true), 450);
          }, 320);
        }
        return next;
      });
    }, 75);
    return () => {
      clearInterval(progressTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  const filled = Math.floor((progress / 100) * BOOT_SEGMENTS);
  const label = (bootLabels.find(([lo, hi]) => progress >= lo && progress < hi) ?? bootLabels[4])[2];
  const miniBracket: CSSProperties = { position: 'absolute', width: 8, height: 8, display: 'block' };

  return (
    <div
      style={{
        borderBottom: '1px solid #2A2D32',
        padding: '13px 48px',
        background: '#0A0B0D',
        overflow: 'hidden',
        transition: 'opacity .4s, max-height .45s',
        opacity: fading ? 0 : 1,
        maxHeight: fading ? 0 : 80,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 28, ...mono, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        <span style={{ color: '#FF5A36', whiteSpace: 'nowrap' }}>&gt; PSYPAD.SYS</span>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', display: 'flex', gap: 3, padding: '5px 7px', border: '1px solid #2A2D32' }}>
            <span style={{ ...miniBracket, top: -2, left: -2, borderTop: '2px solid #9CA0A8', borderLeft: '2px solid #9CA0A8' }} />
            <span style={{ ...miniBracket, top: -2, right: -2, borderTop: '2px solid #9CA0A8', borderRight: '2px solid #9CA0A8' }} />
            <span style={{ ...miniBracket, bottom: -2, left: -2, borderBottom: '2px solid #9CA0A8', borderLeft: '2px solid #9CA0A8' }} />
            <span style={{ ...miniBracket, bottom: -2, right: -2, borderBottom: '2px solid #9CA0A8', borderRight: '2px solid #9CA0A8' }} />
            {Array.from({ length: BOOT_SEGMENTS }, (_, i) => (
              <div key={i} style={{ width: 22, height: 16, background: i < filled ? '#FF5A36' : '#15171A' }} />
            ))}
          </div>
          <span style={{ color: '#FF5A36', letterSpacing: '0.08em', minWidth: 44 }}>
            {String(progress).padStart(3, '0')}%
          </span>
          <span style={{ color: '#9CA0A8', fontSize: 11, letterSpacing: '0.14em' }}>{label}</span>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div id="hero">
      <BootStrip />

      <section style={{ position: 'relative', maxWidth: 1320, margin: '0 auto', padding: '72px 56px 96px' }}>
        {/* Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            ...mono,
            fontSize: 12,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#FF5A36',
            marginBottom: 52,
            animation: 'rise .6s cubic-bezier(.2,.7,.2,1) both',
            animationDelay: '.9s',
          }}
        >
          <span style={{ width: 7, height: 7, background: '#FF5A36', display: 'inline-block' }} />
          &gt; SYSTEM.USER
        </div>

        {/* HUD frame */}
        <div
          style={{
            position: 'relative',
            border: '1px solid #0A0B0D',
            background: '#FF5A36',
            animation: 'rise .7s cubic-bezier(.2,.7,.2,1) both',
            animationDelay: '1.05s',
          }}
        >
          {/* Folder tab on top */}
          <div
            style={{
              position: 'absolute',
              top: -33,
              left: -1,
              height: 33,
              background: '#0A0B0D',
              clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 100%, 0 100%)',
              padding: '1px 1px 0 1px',
            }}
          >
            <div
              style={{
                height: '100%',
                background: '#FF5A36',
                clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 100%, 0 100%)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '0 52px 0 18px',
                ...mono,
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#0A0B0D',
              }}
            >
              <span style={{ width: 7, height: 7, background: '#0A0B0D', display: 'inline-block' }} />
              SYS.USER&nbsp;//&nbsp;FIG.01
            </div>
          </div>

          {/* Corner L-brackets (black on orange) */}
          <span style={{ position: 'absolute', top: -3, left: -3, width: 20, height: 20, borderTop: '3px solid #0A0B0D', borderLeft: '3px solid #0A0B0D', display: 'block' }} />
          <span style={{ position: 'absolute', bottom: -3, left: -3, width: 20, height: 20, borderBottom: '3px solid #0A0B0D', borderLeft: '3px solid #0A0B0D', display: 'block' }} />
          {/* Notched corners */}
          <span style={{ position: 'absolute', bottom: -1, right: -1, width: 38, height: 38, background: '#0A0B0D', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)', display: 'block', zIndex: 2 }} />
          <span style={{ position: 'absolute', bottom: 10, right: 10, width: 10, height: 10, background: '#0A0B0D', display: 'block', zIndex: 2 }} />
          <span style={{ position: 'absolute', top: -1, right: -1, width: 18, height: 18, background: '#0A0B0D', clipPath: 'polygon(0 0, 100% 0, 100% 100%)', display: 'block', zIndex: 2 }} />
          {/* Crosshairs */}
          <span style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', ...mono, fontSize: 14, color: '#0A0B0D', lineHeight: 1 }}>✦</span>
          <span style={{ position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)', ...mono, fontSize: 14, color: '#0A0B0D', lineHeight: 1 }}>✦</span>

          {/* Blueprint construction guides */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', left: 0, right: 0, top: '34%', height: 1, background: 'rgba(0,0,0,0.18)' }} />
            <span style={{ position: 'absolute', left: 0, right: 0, top: '67%', height: 1, background: 'rgba(0,0,0,0.18)' }} />
            <span style={{ position: 'absolute', top: 0, bottom: 0, left: '38%', width: 1, background: 'rgba(0,0,0,0.12)' }} />
            <span style={{ position: 'absolute', top: 14, left: 14, ...mono, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(0,0,0,0.45)' }}>FIG.01</span>
          </div>

          <div style={{ position: 'relative', zIndex: 1, padding: '44px 52px 40px' }}>
            <div style={{ ...mono, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#0A0B0D', marginBottom: 16 }}>
              ROLE.PRIMARY — INGENIARIUS MACHINARUM
            </div>

            <h1 style={{ margin: 0, ...display, fontSize: 'clamp(52px, 9vw, 128px)', lineHeight: 0.92, letterSpacing: '-0.025em' }}>
              <span style={{ color: '#0A0B0D' }}>Sylan</span>
              <br />
              <span style={{ color: 'transparent', WebkitTextStroke: '2px #0A0B0D' }}>Padmakumar</span>
              <span
                style={{
                  display: 'inline-block',
                  width: '0.14em',
                  height: '0.85em',
                  background: '#0A0B0D',
                  marginLeft: '0.1em',
                  verticalAlign: 'baseline',
                  animation: 'blink 1.05s steps(1) infinite',
                }}
              />
            </h1>

            {/* Scrolling ticker + CTA */}
            <div style={{ display: 'flex', alignItems: 'stretch', border: '1px solid #0A0B0D', marginTop: 36, overflow: 'hidden', background: 'rgba(0,0,0,0.08)' }}>
              <div style={{ flex: 1, overflow: 'hidden', padding: '12px 18px', borderRight: '1px solid #0A0B0D' }}>
                <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marquee 22s linear infinite' }}>
                  <span style={{ ...mono, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A0B0D' }}>{tickerText}</span>
                  <span aria-hidden="true" style={{ ...mono, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A0B0D' }}>{tickerText}</span>
                </div>
              </div>
              <a
                href="#work"
                className="hero-cta"
                style={{
                  padding: '12px 28px',
                  ...mono,
                  fontSize: 13,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                [ VIEW WORK ] &nbsp;›››
              </a>
            </div>
          </div>
        </div>

        {/* Status + Network below frame */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            marginTop: 28,
            animation: 'rise .6s cubic-bezier(.2,.7,.2,1) both',
            animationDelay: '1.5s',
          }}
        >
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', ...mono, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <span style={{ padding: '9px 16px', border: '1px solid #FF5A36', color: '#FF5A36' }}>[ ACCESS GRANTED ]</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 16px', border: '1px solid #2A2D32', color: '#9CA0A8' }}>
              <span style={{ width: 8, height: 8, background: '#FF5A36', display: 'inline-block', animation: 'pulse 1.6s ease-in-out infinite' }} />
              STATUS: ONLINE
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', ...mono, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            <span style={{ color: '#9CA0A8', letterSpacing: '0.2em', alignSelf: 'center' }}>NETWORK.CONNECT</span>
            <a href={site.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 18px' }}>
              <svg {...networkIconProps}>
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="6" cy="18" r="2.5" />
                <circle cx="18" cy="8" r="2.5" />
                <path d="M6 8.5v7M8.5 6H14a2 2 0 0 1 2 2v.5M16 10.5v3a2 2 0 0 1-2 2H6" />
              </svg>
              GITHUB
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer" className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 18px' }}>
              <svg {...networkIconProps}>
                <rect x="3" y="3" width="18" height="18" />
                <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4" />
              </svg>
              LINKEDIN
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 18px' }}>
              <svg {...networkIconProps}>
                <rect x="3" y="5" width="18" height="14" />
                <path d="M3 6l9 7 9-7" />
              </svg>
              EMAIL
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

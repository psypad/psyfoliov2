import type { CSSProperties } from 'react';
import Reveal from '../components/Reveal';
import { useClock } from '../hooks/useClock';
import { site } from '../config';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function FooterSection() {
  const time = useClock();

  return (
    <footer id="footer" style={{ position: 'relative', borderTop: '1px solid #2A2D32', background: '#0A0B0D', overflow: 'hidden' }}>
      <Reveal>
        <div
          className="footer-grid"
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 1320,
            margin: '0 auto',
            padding: '112px 56px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 32,
            alignItems: 'start',
          }}
        >
          <div style={{ gridColumn: '1 / span 6' }}>
            <div style={{ ...mono, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FF5A36', marginBottom: 22 }}>
              &gt; ./open-channel
            </div>
            <h2 style={{ margin: 0, ...display, fontSize: 'clamp(44px, 5.5vw, 84px)', lineHeight: 0.9, letterSpacing: '-0.03em', color: '#F4F2EA' }}>
              Let's build
              <br />
              something
            </h2>
          </div>
          <div style={{ gridColumn: '7 / span 3' }}>
            <div style={{ ...mono, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9CA0A8', marginBottom: 20 }}>
              /Quick links
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {quickLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="btn-ghost"
                  style={{ padding: '9px 16px', ...mono, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div style={{ gridColumn: '10 / span 3' }}>
            <div style={{ ...mono, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9CA0A8', marginBottom: 20 }}>
              /Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
              <a
                href="#contact"
                className="btn-solid"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 22px',
                  ...mono,
                  fontSize: 12,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                [ START TRANSMISSION ]
              </a>
              <span style={{ ...mono, fontSize: 13, letterSpacing: '0.06em', color: '#9CA0A8' }}>{site.email}</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Session end line */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1320,
          margin: '64px auto 0',
          padding: '0 56px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          ...mono,
          fontSize: 12,
          letterSpacing: '0.08em',
          color: '#9CA0A8',
        }}
      >
        <span>
          &gt; session end // LOCAL.TIME <span style={{ color: '#FF5A36' }}>{time}</span>
        </span>
        <span>{site.version} // © 2026 psypad.sys</span>
      </div>

      {/* Giant ghost nickname, cropped by page bottom */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          marginTop: 12,
          height: '0.74em',
          fontSize: 'clamp(120px, 19vw, 300px)',
          overflow: 'hidden',
          pointerEvents: 'none',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            ...display,
            fontSize: '1em',
            lineHeight: 0.75,
            letterSpacing: '-0.02em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(244,242,234,0.1)',
            display: 'inline-block',
          }}
        >
          PSYPAD
        </span>
      </div>
    </footer>
  );
}

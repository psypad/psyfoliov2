import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Reveal from '../components/Reveal';
import SessionLine from '../components/SessionLine';
import { site } from '../config';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

const fieldStyle: CSSProperties = {
  gridColumn: '1 / -1',
  padding: '14px 16px',
  background: 'rgba(10,11,13,0.55)',
  border: '1px solid rgba(255,90,54,0.3)',
  color: '#F4F2EA',
  caretColor: '#FF5A36',
  ...mono,
  fontSize: 13,
  letterSpacing: '0.08em',
  transition: 'border-color .3s cubic-bezier(.22,1,.36,1), box-shadow .3s cubic-bezier(.22,1,.36,1)',
};

const socialIcon: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 38,
  height: 38,
  background: '#FF5A36',
  color: '#0A0B0D',
  flexShrink: 0,
};

const channels = [
  {
    href: site.githubUrl,
    label: site.githubLabel,
    path: 'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.25C22 6.58 17.52 2 12 2z',
  },
  {
    href: site.linkedinUrl,
    label: site.linkedinLabel,
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
  },
  // {
  //   href: site.youtubeUrl,
  //   label: site.youtubeLabel,
  //   path: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  // },
];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const sentTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(sentTimer.current), []);

  const submit = () => {
    const subject = encodeURIComponent(`[TRANSMISSION] ${name || 'New message'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
    clearTimeout(sentTimer.current);
    sentTimer.current = setTimeout(() => setSent(false), 5000);
  };

  const typing = name || email || message;
  const readState = sent ? 'SENT......' : typing ? 'READING...' : 'STANDBY...';

  return (
    <div id="contact" style={{ position: 'relative' }}>
      <section
        className="contact-grid"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1440,
          margin: '0 auto',
          padding: 'var(--space-section) 56px 128px',
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1fr) minmax(420px, 1.1fr)',
          gap: 72,
          alignItems: 'start',
        }}
      >
        {/* LEFT: heading + socials */}
        <Reveal>
          <div style={{ ...mono, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FF5A36', marginBottom: 18 }}>
            &gt; ./open-channel --priority high
          </div>
          <h1 style={{ margin: '0 0 22px', ...display, fontSize: 'clamp(48px, 6vw, 96px)', lineHeight: 0.9, letterSpacing: '-0.03em' }}>
            Get in
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: '2px #FF5A36' }}>touch</span>
          </h1>
          <p style={{ margin: '0 0 44px', maxWidth: 420, ...mono, fontSize: 14, lineHeight: 1.7, letterSpacing: '0.06em', color: '#9CA0A8', textTransform: 'uppercase' }}>
            Follow the signal — or open a direct line below.
          </p>

          {/* Social channel list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 380 }}>
            {channels.map((c) => (
              <a
                key={c.label + c.path.slice(0, 8)}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '13px 16px',
                  ...mono,
                  fontSize: 13,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                <span style={socialIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={c.path} />
                  </svg>
                </span>
                {c.label}
              </a>
            ))}
          </div>
        </Reveal>

        {/* RIGHT: HUD transmission form */}
        <Reveal delay={0.15}>
          {/* transmission panel — pale signal-orange wash so it lifts off the page */}
          <div
            style={{
              position: 'relative',
              background: 'rgba(255,90,54,0.06)',
              border: '1px solid rgba(255,90,54,0.4)',
            }}
          >
            <span style={{ position: 'absolute', top: -3, left: -3, width: 18, height: 18, borderTop: '3px solid #FF5A36', borderLeft: '3px solid #FF5A36' }} />
            <span style={{ position: 'absolute', bottom: -3, right: -3, width: 18, height: 18, borderBottom: '3px solid #FF5A36', borderRight: '3px solid #FF5A36' }} />

            {/* header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: '12px 18px',
                borderBottom: '1px solid rgba(255,90,54,0.25)',
                ...mono,
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ color: '#FF5A36' }}>■ transmission.form</span>
              <span style={{ color: '#9CA0A8' }}>CH/04 — SECURE</span>
            </div>

            <div style={{ padding: '30px 32px 28px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="NAME ..." style={fieldStyle} />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="@COMMS ..." style={fieldStyle} />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="MESSAGE ..."
                rows={6}
                style={{ ...fieldStyle, lineHeight: 1.6, resize: 'vertical', minHeight: 130 }}
              />
            </div>

            {/* reading strip + submit */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginTop: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                <span style={{ padding: '3px 8px', background: '#FF5A36', color: '#0A0B0D', ...mono, fontSize: 10, letterSpacing: '0.14em' }}>{readState}</span>
                <span
                  aria-hidden="true"
                  style={{
                    flex: 1,
                    height: 1,
                    backgroundImage: 'repeating-linear-gradient(90deg, #FF5A36 0 8px, transparent 8px 16px)',
                    opacity: 0.3,
                    animation: 'dashMove 1.4s linear infinite',
                  }}
                />
              </div>
              <button
                onClick={submit}
                className="btn-solid"
                style={{
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 28px',
                  border: '1px solid #FF5A36',
                  ...mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                SUBMIT &nbsp;›››
              </button>
            </div>
            </div>
          </div>

          {/* OR EMAIL line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 34, ...mono, fontSize: 14, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <span style={{ color: '#9CA0A8' }}>OR EMAIL:</span>
            <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <span style={{ width: 34, height: 1, background: '#FF5A36', display: 'inline-block' }} />
              <span style={{ width: 8, height: 8, background: '#FF5A36', display: 'inline-block' }} />
            </span>
            <a href={`mailto:${site.email}`} className="mail-link">
              sylan.padmakumar@gmail.com
            </a>
          </div>
        </Reveal>
      </section>

      <SessionLine
        left={
          <>
            &gt; module 04 // channel open{' '}
            <span style={{ display: 'inline-block', width: 8, height: 14, background: '#FF5A36', verticalAlign: 'middle', animation: 'blink 1.05s steps(1) infinite' }} />
          </>
        }
      />
    </div>
  );
}

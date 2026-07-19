import type { CSSProperties } from 'react';
import Reveal from '../components/Reveal';
import SessionLine from '../components/SessionLine';
import { useScrollSteps } from '../hooks/useScrollSteps';
import { posts, featuredPosts } from '../lib/posts';
import { site } from '../config';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

const channelIconProps = {
  width: 14,
  height: 14,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'square' as const,
};

const badgeOf = (kind: 'post' | 'video') => (kind === 'video' ? 'VID.LOG' : 'TXT.LOG');
const glyphOf = (kind: 'post' | 'video') => (kind === 'video' ? '▶' : '¶');

export default function BlogSection() {
  const steps = Math.max(1, featuredPosts.length);
  const { ref, active, scrollToStep } = useScrollSteps(steps);
  const cur = featuredPosts[Math.min(active, featuredPosts.length - 1)];

  return (
    <div id="blog">
      {/* Pinned viewport: header + channel bar + featured share one screen
          while scroll walks the featured posts */}
      <div ref={ref} style={{ height: `${steps * 100}vh`, position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <div className="blog-inner" style={{ width: '100%', maxWidth: 1180, margin: '0 auto', padding: '72px 56px 24px' }}>
            {/* Page header */}
            <Reveal>
              <div style={{ ...mono, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FF5A36', marginBottom: 14 }}>
                &gt; tail -f transmissions.log
              </div>
              <h1 style={{ margin: 0, ...display, fontSize: 'clamp(42px, 5vw, 80px)', lineHeight: 0.9, letterSpacing: '-0.03em' }}>
                Notes from <span style={{ color: 'transparent', WebkitTextStroke: '2px #FF5A36' }}>the terminal</span>
              </h1>
            </Reveal>

            {/* Channel bar */}
            <Reveal delay={0.1}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 18,
                  margin: '28px 0 0',
                  padding: '14px 22px',
                  border: '1px solid #2A2D32',
                  background: 'rgba(10,11,13,0.92)',
                  position: 'relative',
                }}
              >
                <span style={{ position: 'absolute', top: -3, left: -3, width: 16, height: 16, borderTop: '3px solid #FF5A36', borderLeft: '3px solid #FF5A36' }} />
                <span style={{ position: 'absolute', bottom: -3, right: -3, width: 16, height: 16, borderBottom: '3px solid #FF5A36', borderRight: '3px solid #FF5A36' }} />
                <span style={{ ...mono, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9CA0A8' }}>/Broadcast channels</span>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', ...mono, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <a href={site.youtubeUrl} target="_blank" rel="noreferrer" className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 18px' }}>
                    <svg {...channelIconProps}>
                      <rect x="2" y="5" width="20" height="14" />
                      <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
                    </svg>
                    YOUTUBE
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Featured showcase */}
            {cur && (
              <div
                style={{
                  position: 'relative',
                  marginTop: 32,
                  border: '1px solid #2A2D32',
                  background: 'rgba(10,11,13,0.94)',
                  clipPath: 'polygon(0 0, calc(100% - 72px) 0, 100% 72px, 100% 100%, 0 100%)',
                  minHeight: 'min(440px, 52vh)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                }}
              >
                {/* diagonal corner fill */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: 72,
                    height: 72,
                    background: 'linear-gradient(225deg, #FF5A36 0%, #FF5A36 12%, transparent 12.5%)',
                    pointerEvents: 'none',
                  }}
                />
                {/* giant watermark glyph */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...mono,
                    fontSize: 340,
                    color: 'rgba(255,90,54,0.04)',
                    pointerEvents: 'none',
                    lineHeight: 1,
                  }}
                >
                  {glyphOf(cur.kind)}
                </span>

                {/* top rail: stepper + dotted line + tag */}
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 18, padding: '22px 28px', ...mono, fontSize: 12, letterSpacing: '0.12em' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {featuredPosts.map((p, i) => {
                      const on = i === active;
                      return (
                        <button
                          key={p.slug}
                          onClick={() => scrollToStep(i)}
                          style={{
                            cursor: 'pointer',
                            padding: '4px 10px',
                            background: on ? 'rgba(255,90,54,0.12)' : 'transparent',
                            border: `1px solid ${on ? '#FF5A36' : '#2A2D32'}`,
                            color: on ? '#FF5A36' : '#9CA0A8',
                            ...mono,
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            transition: 'all .3s cubic-bezier(.22,1,.36,1)',
                          }}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>
                  <span aria-hidden="true" style={{ flex: 1, height: 2, backgroundImage: 'repeating-linear-gradient(90deg, #2A2D32 0 6px, transparent 6px 12px)' }} />
                  <span style={{ padding: '4px 10px', border: '1px solid #2A2D32', color: '#9CA0A8', textTransform: 'uppercase' }}>{cur.tag}</span>
                </div>

                {/* content — keyed so the featIn animation replays on each scroll step */}
                <div
                  key={cur.slug}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: 28,
                    padding: '0 28px 28px',
                    animation: 'featIn .6s cubic-bezier(.16,1,.3,1) both',
                  }}
                >
                  <div style={{ maxWidth: 720 }}>
                    <div style={{ ...mono, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FF5A36', marginBottom: 14 }}>
                      § FEATURED // {badgeOf(cur.kind)} · {cur.date}
                    </div>
                    <h2 style={{ margin: '0 0 14px', ...display, fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 0.94, letterSpacing: '-0.02em', color: '#F4F2EA' }}>
                      {cur.title}
                    </h2>
                    <p style={{ margin: '0 0 24px', maxWidth: 560, fontSize: 15, lineHeight: 1.6, color: '#9CA0A8' }}>{cur.excerpt}</p>
                    <a
                      href={cur.url ?? `#/blog/${cur.slug}`}
                      {...(cur.url ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="btn-solid"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '14px 26px',
                        ...mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      [ {cur.kind === 'video' ? 'WATCH' : 'READ'} TRANSMISSION ] &nbsp;›››
                    </a>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => scrollToStep(active - 1)} className="carousel-btn" style={{ width: 52, height: 52, ...mono, fontSize: 18 }}>
                      ‹
                    </button>
                    <button onClick={() => scrollToStep(active + 1)} className="carousel-btn" style={{ width: 52, height: 52, ...mono, fontSize: 18 }}>
                      ›
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feed */}
      <section className="feed-sec" style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: '24px 56px 128px' }}>
        <Reveal>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 8,
              ...mono,
              fontSize: 12,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#9CA0A8',
            }}
          >
            <span style={{ color: '#FF5A36' }}>§ FEED</span>
            <span style={{ flex: 1, height: 1, background: '#2A2D32' }} />
            <span>SORTED BY LATEST RELEASE</span>
          </div>
        </Reveal>

        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.07}>
            <a
              href={p.url ?? `#/blog/${p.slug}`}
              {...(p.url ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="feed-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 96px 1fr auto',
                alignItems: 'center',
                gap: 24,
                padding: '26px 20px',
                borderBottom: '1px solid #2A2D32',
                position: 'relative',
              }}
            >
              {/* Date */}
              <div style={{ ...mono, fontSize: 12, letterSpacing: '0.1em', color: '#9CA0A8', lineHeight: 1.7 }}>
                <div style={{ color: p.kind === 'video' ? '#FF5A36' : '#F4F2EA' }}>{badgeOf(p.kind)}</div>
                <div>{p.date}</div>
              </div>
              {/* Thumb */}
              <div
                style={{
                  position: 'relative',
                  width: 96,
                  height: 64,
                  border: '1px solid #2A2D32',
                  backgroundImage: 'radial-gradient(circle, rgba(255,90,54,0.22) 1px, transparent 1px)',
                  backgroundSize: '10px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ ...mono, fontSize: 22, color: 'rgba(255,90,54,0.65)' }}>{glyphOf(p.kind)}</span>
              </div>
              {/* Title + excerpt */}
              <div className="feed-main">
                <h3 style={{ margin: '0 0 7px', ...display, fontSize: 'clamp(19px, 2vw, 26px)', lineHeight: 1.05, letterSpacing: '-0.01em' }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: '#9CA0A8' }}>{p.excerpt}</p>
              </div>
              {/* Arrow */}
              <span className="feed-arrow" style={{ ...mono, fontSize: 20, color: '#FF5A36' }}>↗</span>
              {/* latest marker */}
              {i === 0 && (
                <span style={{ position: 'absolute', top: 14, right: 14, display: 'flex', alignItems: 'center', gap: 7, ...mono, fontSize: 10, letterSpacing: '0.16em', color: '#FF5A36' }}>
                  <span style={{ width: 6, height: 6, background: '#FF5A36', display: 'inline-block', animation: 'pulse 1.6s ease-in-out infinite' }} />
                  LATEST
                </span>
              )}
            </a>
          </Reveal>
        ))}

        {/* EOF */}
        <div style={{ padding: '26px 20px', ...mono, fontSize: 12, letterSpacing: '0.12em', color: '#9CA0A8' }}>
          &gt; EOF — {String(posts.length).padStart(2, '0')} TRANSMISSIONS{' '}
          <span style={{ display: 'inline-block', width: 8, height: 14, background: '#FF5A36', verticalAlign: 'middle', animation: 'blink 1.05s steps(1) infinite' }} />
        </div>
      </section>

      <SessionLine left={<>&gt; module 03 // transmissions.log</>} maxWidth={1180} />
    </div>
  );
}

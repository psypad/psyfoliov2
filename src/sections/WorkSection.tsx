import { useState, type CSSProperties } from 'react';
import Reveal from '../components/Reveal';
import SessionLine from '../components/SessionLine';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

type Kind = 'build' | 'paper';
type Filter = 'all' | 'builds' | 'papers';

interface Card {
  id: string;
  type: Kind;
  num: string;
  badge: string;
  badgeColor: string;
  glyph: string;
  figLabel: string;
  title: string;
  desc: string;
  tags: string[];
  action: string;
  href: string;
  tilt: string;
}

const cards: Card[] = [
  {
    id: 'shell', type: 'build', num: 'REC.001', badge: 'SYS.BUILD', badgeColor: '#FF5A36',
    glyph: '>_', figLabel: 'FIG.W1 — TERMINAL',
    title: 'Shell',
    desc: 'A post-modern adaptation of the POSIX shell — trimming legacy features and modernizing it into a bare-bones scripting language.',
    tags: ['RUST'], action: '[ VIEW REPOSITORY ]', href: 'https://github.com/psypad/rust-shell', tilt: '-0.6deg',
  },
  {
    id: 'malformer', type: 'build', num: 'REC.002', badge: 'SYS.BUILD', badgeColor: '#FF5A36',
    glyph: '☣', figLabel: 'FIG.W2 — CLASSIFIER',
    title: 'Malformer',
    desc: 'Enhancing malware classification and detection with machine learning — exploring how the Transformer architecture can aid malware analysis.',
    tags: ['PYTHON', 'CUDA'], action: '[ VIEW REPOSITORY ]', href: 'https://github.com/psypad/Malformer', tilt: '0.5deg',
  },
  {
    id: 'yolo', type: 'paper', num: 'DOC.001', badge: 'DOC.PAPER', badgeColor: '#F4F2EA',
    glyph: '¶', figLabel: 'FIG.W3 — RESEARCH',
    title: 'YOLOv8 vs YOLOv11: Malware Image Classification',
    desc: 'A comparative analysis of YOLOv8 and YOLOv11 architectures applied to malware image classification.',
    tags: ['RESEARCH', 'PDF'], action: '[ READ DOCUMENT ]', href: 'https://www.researchgate.net/publication/408320110_Comparative_Analysis_of_YOLOv8_and_YOLOv11_for_Malware_Image_Classification', tilt: '-0.7deg',
  },  
  {
    id: 'Task', type: 'build', num: 'REC.003', badge: 'SYS.BUILD', badgeColor: '#FF5A36',
    glyph: '✦', figLabel: 'FIG.W3 — App',
    title: 'Task',
    desc: 'Track your life or don\'t',
    tags: ['Rust', 'TypeScript'], action: '[ VIEW REPOSITORY ]', href: 'https://github.com/psypad/task', tilt: '0.5deg',
  },
  {
    id: 'resume', type: 'paper', num: 'DOC.002', badge: 'DOC.PAPER', badgeColor: '#F4F2EA',
    glyph: '§', figLabel: 'FIG.P — DOSSIER',
    title: 'Resume',
    desc: 'The body of work I want to put out there — roles, builds, and research in one document.',
    tags: ['PDF'], action: '[ READ DOCUMENT ]', href: 'https://drive.google.com/file/d/1ULytBp_iLQrV24xxG4II25wwBNdze8zJ/view?usp=sharing', tilt: '-0.4deg',
  },
];

const pad2 = (n: number) => String(n).padStart(2, '0');

// ruler tick pattern: heights of the marks, orange one in the middle
const rulerTicks = [14, 8, 8, 14, 8, 8, 14, 8, 8, 14, 8, 8, 14, 8, 14];

export default function WorkSection() {
  const [filter, setFilter] = useState<Filter>('all');

  const shown = cards.filter((c) => filter === 'all' || c.type === (filter === 'builds' ? 'build' : 'paper'));

  const filters: Array<{ key: Filter; label: string; count: number }> = [
    { key: 'all', label: 'ALL', count: cards.length },
    { key: 'builds', label: 'BUILDS', count: cards.filter((c) => c.type === 'build').length },
    { key: 'papers', label: 'PAPERS', count: cards.filter((c) => c.type === 'paper').length },
  ];

  return (
    <div id="work">
      <section className="work-sec" style={{ position: 'relative', maxWidth: 1440, margin: '0 auto', padding: 'var(--space-section) 56px 128px' }}>
        {/* Page header */}
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: 28 }}>
            <div>
              <div style={{ ...mono, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FF5A36', marginBottom: 22 }}>
                &gt; ./operations-archive --merge papers
              </div>
              <h1 style={{ margin: 0, ...display, fontSize: 'clamp(52px, 7.5vw, 112px)', lineHeight: 0.9, letterSpacing: '-0.03em' }}>
                Selected
                <br />
                <span style={{ color: 'transparent', WebkitTextStroke: '2px #FF5A36' }}>Works</span>
              </h1>
            </div>
            {/* Filter chips */}
            <div style={{ display: 'flex', gap: 10 }}>
              {filters.map((f) => {
                const on = filter === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    style={{
                      cursor: 'pointer',
                      padding: '9px 18px',
                      background: on ? 'rgba(255,90,54,0.1)' : 'transparent',
                      border: `1px solid ${on ? '#FF5A36' : '#2A2D32'}`,
                      color: on ? '#FF5A36' : '#9CA0A8',
                      ...mono,
                      fontSize: 12,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      transition: 'all .3s cubic-bezier(.22,1,.36,1)',
                    }}
                  >
                    [ {f.label} {pad2(f.count)} ]
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Ruler divider */}
        <Reveal delay={0.1}>
          <div
            aria-hidden="true"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              margin: '52px 0 64px',
              borderBottom: '1px solid #2A2D32',
              paddingBottom: 6,
            }}
          >
            {rulerTicks.map((h, i) => (
              <span key={i} style={{ width: 1, height: h, background: i === 6 ? '#FF5A36' : '#2A2D32' }} />
            ))}
          </div>
        </Reveal>

        {/* Card grid */}
        <div className="work-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32, alignItems: 'stretch' }}>
          {shown.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.09} style={{ display: 'flex' }}>
              <a
                href={c.href}
                className="work-card"
                style={
                  {
                    '--tilt': c.tilt,
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    overflow: 'hidden',
                  } as CSSProperties
                }
              >
                {/* sheen sweep */}
                <span
                  aria-hidden="true"
                  className="sheen"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: '44%',
                    background: 'linear-gradient(90deg, transparent, rgba(255,90,54,0.07), transparent)',
                    transform: 'translateX(-130%) skewX(-18deg)',
                    pointerEvents: 'none',
                  }}
                />
                {/* corner notch */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: -1,
                    right: -1,
                    width: 16,
                    height: 16,
                    background: '#0A0B0D',
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                    zIndex: 2,
                  }}
                />

                {/* Card header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '13px 18px',
                    borderBottom: '1px solid #2A2D32',
                    ...mono,
                    fontSize: 11,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 9, color: c.badgeColor }}>
                    <span style={{ width: 7, height: 7, background: c.badgeColor, display: 'inline-block' }} />
                    {c.badge}
                  </span>
                  <span style={{ color: '#9CA0A8' }}>{c.num}</span>
                </div>

                {/* Visual strip */}
                <div
                  style={{
                    position: 'relative',
                    height: 118,
                    borderBottom: '1px solid #2A2D32',
                    backgroundImage: 'radial-gradient(circle, rgba(255,90,54,0.22) 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <span style={{ ...mono, fontSize: 44, color: 'rgba(255,90,54,0.5)' }}>{c.glyph}</span>
                  <span aria-hidden="true" style={{ position: 'absolute', bottom: 8, left: 14, ...mono, fontSize: 10, letterSpacing: '0.16em', color: 'rgba(156,160,168,0.6)' }}>
                    {c.figLabel}
                  </span>
                  <span aria-hidden="true" style={{ position: 'absolute', top: 8, right: 14, ...mono, fontSize: 13, color: '#2A2D32' }}>+</span>
                </div>

                {/* Body */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '26px 24px 24px', flex: 1 }}>
                  <h3 style={{ margin: 0, ...display, fontSize: 24, lineHeight: 1.05, letterSpacing: '-0.01em' }}>{c.title}</h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#9CA0A8', flex: 1 }}>{c.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: '5px 10px',
                          border: '1px solid #2A2D32',
                          ...mono,
                          fontSize: 10,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: '#9CA0A8',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '13px 18px',
                    borderTop: '1px solid #2A2D32',
                    ...mono,
                    fontSize: 12,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  <span style={{ color: '#FF5A36' }}>{c.action}</span>
                  <span style={{ color: '#FF5A36' }}>›››</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <SessionLine left={<>&gt; module 02 // {pad2(shown.length)} RECORDS SHOWN</>} />
    </div>
  );
}

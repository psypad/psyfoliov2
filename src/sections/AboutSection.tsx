import type { CSSProperties } from 'react';
import SessionLine from '../components/SessionLine';
import { useClock } from '../hooks/useClock';
import { useScrollSteps } from '../hooks/useScrollSteps';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

const sections = [
  {
    label: 'BIO',
    title: ['Human behind', 'the handle'],
    blurb: 'Sylan Padmakumar — full stack engineer writing software from 08.52° N. PSYPAD is the callsign; shipping is the job.',
  },
  {
    label: 'STACK',
    title: ['Tools of', 'the trade'],
    blurb: 'Across the stack — typed frontends, node services, data layers, deploy pipelines. Whatever the problem needs.',
  },
  {
    label: 'ETHOS',
    title: ['Build at', 'the edge'],
    blurb: 'Open source by default. Small ships, tight loops, owning the whole system end to end.',
  },
];

const stack = [
  { name: 'TYPESCRIPT', pct: '92%' },
  { name: 'REACT / UI', pct: '88%' },
  { name: 'NODE.JS', pct: '90%' },
  { name: 'DATA / SQL', pct: '78%' },
  { name: 'INFRA / CI', pct: '74%' },
];

const ethos = [
  { num: '01', text: 'Ship small, ship often', color: '#F4F2EA' },
  { num: '02', text: 'Own the whole stack', color: '#F4F2EA' },
  { num: '03', text: 'Default to open source', color: '#F4F2EA' },
  { num: '04', text: 'Build at the edge', color: '#FF5A36' },
];

/** Shared chrome for the three preview panels. */
function Panel({ header, code, children }: { header: string; code: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        width: '100%',
        border: '1px solid #2A2D32',
        background: 'rgba(10,11,13,0.92)',
        animation: 'panelIn .6s cubic-bezier(.16,1,.3,1) both',
        position: 'relative',
      }}
    >
      <span style={{ position: 'absolute', top: -3, left: -3, width: 18, height: 18, borderTop: '3px solid #FF5A36', borderLeft: '3px solid #FF5A36' }} />
      <span style={{ position: 'absolute', bottom: -3, right: -3, width: 18, height: 18, borderBottom: '3px solid #FF5A36', borderRight: '3px solid #FF5A36' }} />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 18px',
          borderBottom: '1px solid #2A2D32',
          ...mono,
          fontSize: 11,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ color: '#FF5A36' }}>■ {header}</span>
        <span style={{ color: '#9CA0A8' }}>{code}</span>
      </div>
      {children}
    </div>
  );
}

export default function AboutSection() {
  const time = useClock();
  const { ref, active, scrollToStep } = useScrollSteps(sections.length);

  return (
    <>
      {/* Tall wrapper: the inner viewport pins while scroll walks BIO → STACK → ETHOS */}
      <div id="about" ref={ref} style={{ height: '300vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <section
            className="about-grid"
            style={{
              width: '100%',
              maxWidth: 1440,
              margin: '0 auto',
              padding: '76px 56px 32px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 72,
              alignItems: 'center',
            }}
          >
            {/* LEFT: stepper + stacked headings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(18px, 4.5vh, 52px)' }}>
              {/* Stepper */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 52, height: 1, background: '#2A2D32', display: 'inline-block' }} />
                  <span style={{ color: '#FF5A36', fontSize: 11, ...mono }}>◄</span>
                </span>
                {sections.map((s, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={s.label}
                      onClick={() => scrollToStep(i)}
                      style={{
                        cursor: 'pointer',
                        padding: '6px 12px',
                        background: on ? 'rgba(255,90,54,0.1)' : 'transparent',
                        border: `1px solid ${on ? '#FF5A36' : '#2A2D32'}`,
                        color: on ? '#FF5A36' : '#9CA0A8',
                        ...mono,
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        whiteSpace: 'nowrap',
                        transition: 'all .3s cubic-bezier(.22,1,.36,1)',
                      }}
                    >
                      {on ? `0${i + 1}  ${s.label}` : `0${i + 1}`}
                    </button>
                  );
                })}
                <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#FF5A36', fontSize: 11, ...mono }}>►</span>
                  <span style={{ width: 52, height: 1, background: '#2A2D32', display: 'inline-block' }} />
                </span>
              </div>

              {/* Headings */}
              {sections.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.label} onClick={() => scrollToStep(i)} style={{ cursor: 'pointer', textAlign: 'center' }}>
                    <h2
                      style={{
                        margin: '0 0 14px',
                        ...display,
                        fontSize: 'clamp(34px, 3.6vw, 58px)',
                        lineHeight: 0.95,
                        letterSpacing: '-0.02em',
                        color: on ? '#FF5A36' : 'rgba(255,90,54,0.26)',
                        textShadow: on
                          ? '0 0 28px rgba(255,90,54,0.38), 0 0 72px rgba(255,90,54,0.16)'
                          : '0 0 14px rgba(255,90,54,0.08)',
                        transition: 'color .45s cubic-bezier(.22,1,.36,1), text-shadow .45s cubic-bezier(.22,1,.36,1)',
                      }}
                    >
                      {s.title[0]}
                      <br />
                      {s.title[1]}
                    </h2>
                    <p
                      style={{
                        margin: '0 auto',
                        maxWidth: 440,
                        fontSize: 15,
                        lineHeight: 1.6,
                        color: on ? '#F4F2EA' : 'rgba(156,160,168,0.45)',
                        transition: 'color .45s cubic-bezier(.22,1,.36,1)',
                      }}
                    >
                      {s.blurb}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* RIGHT: preview panel */}
            <div className="about-fig" style={{ position: 'relative', minHeight: 480, display: 'flex', alignItems: 'center' }}>
              <span aria-hidden="true" style={{ position: 'absolute', top: 0, right: 12, color: '#2A2D32', ...mono, fontSize: 26 }}>+</span>
              <span aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 12, color: '#2A2D32', ...mono, fontSize: 26 }}>+</span>
              <span aria-hidden="true" style={{ position: 'absolute', top: 8, left: 24, color: '#9CA0A8', ...mono, fontSize: 10, letterSpacing: '0.18em' }}>
                FIG.0{active + 1}
              </span>

              {active === 0 && (
                <Panel header="psypad.terminal" code="TTY/01">
                  <div style={{ padding: '30px 32px', ...mono, fontSize: 14, lineHeight: 2.05 }}>
                    <div style={{ color: '#9CA0A8' }}>
                      $ <span style={{ color: '#F4F2EA' }}>whoami --verbose</span>
                    </div>
                    {[
                      ['HANDLE', <span key="v" style={{ color: '#FF5A36' }}>psypad</span>],
                      ['NAME', 'Sylan Padmakumar'],
                      ['ROLE', 'Full Stack Engineer'],
                      ['LOC', '08.52° N / 76.94° E // EARTH'],
                      ['STATUS', <span key="v" style={{ color: '#FF5A36' }}>AVAILABLE FOR WORK</span>],
                      ['UPTIME', time],
                    ].map(([k, v], i) => (
                      <div key={i}>
                        <span style={{ color: '#9CA0A8', display: 'inline-block', minWidth: 90 }}>{k}</span>
                        {v}
                      </div>
                    ))}
                    <div style={{ color: '#9CA0A8' }}>
                      ${' '}
                      <span
                        style={{
                          display: 'inline-block',
                          width: 9,
                          height: 16,
                          background: '#FF5A36',
                          verticalAlign: 'middle',
                          animation: 'blink 1.05s steps(1) infinite',
                        }}
                      />
                    </div>
                  </div>
                </Panel>
              )}

              {active === 1 && (
                <Panel header="stack.diagnostics" code="SYS/02">
                  <div style={{ padding: '30px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {stack.map((s) => (
                      <div
                        key={s.name}
                        style={{ display: 'grid', gridTemplateColumns: '150px 1fr 46px', alignItems: 'center', gap: 16, ...mono, fontSize: 13 }}
                      >
                        <span style={{ color: '#F4F2EA', letterSpacing: '0.06em' }}>{s.name}</span>
                        <div style={{ height: 12, border: '1px solid #2A2D32', position: 'relative', overflow: 'hidden' }}>
                          <div
                            style={{
                              position: 'absolute',
                              inset: '2px auto 2px 2px',
                              width: s.pct,
                              background: 'repeating-linear-gradient(90deg, #FF5A36 0 8px, transparent 8px 12px)',
                              animation: 'tickIn .8s cubic-bezier(.2,.7,.2,1) both',
                            }}
                          />
                        </div>
                        <span style={{ color: '#9CA0A8', textAlign: 'right' }}>{s.pct}</span>
                      </div>
                    ))}
                    <div style={{ marginTop: 6, ...mono, fontSize: 11, letterSpacing: '0.14em', color: '#9CA0A8' }}>
                      ALL MODULES OPERATIONAL — NO FAILURES DETECTED
                    </div>
                  </div>
                </Panel>
              )}

              {active === 2 && (
                <Panel header="ethos.txt" code="DOC/03">
                  <div style={{ padding: '32px 32px', ...mono }}>
                    <div style={{ color: '#9CA0A8', fontSize: 13, marginBottom: 22 }}>$ cat ethos.txt</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {ethos.map((e) => (
                        <div key={e.num} style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
                          <span style={{ color: '#FF5A36', fontSize: 13 }}>{e.num}</span>
                          <span style={{ ...display, fontSize: 22, letterSpacing: '-0.01em', color: e.color }}>{e.text}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 26, fontSize: 11, letterSpacing: '0.14em', color: '#9CA0A8' }}>
                      EOF — 4 LINES // LAST MODIFIED 2026
                    </div>
                  </div>
                </Panel>
              )}
            </div>
          </section>
        </div>
      </div>

      <SessionLine
        left={
          <>
            &gt; module 01 // LOCAL.TIME <span style={{ color: '#FF5A36' }}>{time}</span>
          </>
        }
      />
    </>
  );
}

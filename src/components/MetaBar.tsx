const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'BLOG', href: '#blog' },
  { label: 'CONTACT', href: '#contact' },
];

/** Sticky top meta bar. `center` reflects the section currently in view. */
export default function MetaBar({ center }: { center: React.ReactNode }) {
  return (
    <div
      className="meta-bar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        padding: '18px 56px',
        borderBottom: '1px solid #2A2D32',
        background: 'rgba(10,11,13,0.78)',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      <a href="#hero" className="link-light" style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <span style={{ width: 10, height: 10, background: '#FF5A36', display: 'inline-block' }} />
        psypad.sys
      </a>
      <div className="meta-center" style={{ color: '#9CA0A8', letterSpacing: '0.18em' }}>{center}</div>
      <nav style={{ display: 'flex', gap: 22 }}>
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} className="link-fog">
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

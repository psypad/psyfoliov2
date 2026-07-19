import { useEffect, useMemo, type CSSProperties } from 'react';
import { marked } from 'marked';
import type { Post } from '../lib/posts';

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', monospace" };
const display: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  textTransform: 'uppercase',
};

interface PostReaderProps {
  post: Post;
  onClose: () => void;
}

/** Full-screen reading overlay for a markdown post. */
export default function PostReader({ post, onClose }: PostReaderProps) {
  const html = useMemo(() => marked.parse(post.body, { async: false }) as string, [post]);

  // lock the page scroll behind the overlay; Escape closes
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="page" style={{ position: 'fixed', inset: 0, zIndex: 100, overflowY: 'auto' }}>
      {/* reader meta bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          padding: '18px 56px',
          borderBottom: '1px solid #2A2D32',
          background: 'rgba(10,11,13,0.78)',
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          ...mono,
          fontSize: 12,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, color: '#F4F2EA' }}>
          <span style={{ width: 10, height: 10, background: '#FF5A36', display: 'inline-block' }} />
          psypad.sys
        </div>
        <div style={{ color: '#9CA0A8', letterSpacing: '0.18em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          transmissions.log / {post.slug}
        </div>
        <button
          onClick={onClose}
          className="link-fog"
          style={{ ...mono, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          [ × CLOSE ]
        </button>
      </div>

      <article style={{ maxWidth: 820, margin: '0 auto', padding: '88px 40px 112px', animation: 'enterUp .7s cubic-bezier(.16,1,.3,1) both' }}>
        {/* post meta */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 26, ...mono, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          <span style={{ padding: '4px 10px', background: '#FF5A36', color: '#0A0B0D', fontWeight: 700 }}>
            {post.kind === 'video' ? 'VID.LOG' : 'TXT.LOG'}
          </span>
          <span style={{ padding: '4px 10px', border: '1px solid #2A2D32', color: '#9CA0A8' }}>{post.tag}</span>
          <span style={{ color: '#9CA0A8' }}>{post.date}</span>
          <span style={{ color: '#9CA0A8' }}>· ~{post.readMinutes} MIN READ</span>
        </div>

        <h1 style={{ margin: '0 0 34px', ...display, fontSize: 'clamp(38px, 5vw, 68px)', lineHeight: 0.94, letterSpacing: '-0.025em' }}>
          {post.title}
        </h1>

        {/* divider */}
        <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 40 }}>
          <span style={{ width: 44, height: 2, background: '#FF5A36' }} />
          <span style={{ flex: 1, height: 1, background: '#2A2D32' }} />
        </div>

        <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />

        {/* EOF */}
        <div style={{ marginTop: 56, paddingTop: 22, borderTop: '1px solid #2A2D32', ...mono, fontSize: 12, letterSpacing: '0.12em', color: '#9CA0A8' }}>
          &gt; EOF — {post.slug}.md{' '}
          <span style={{ display: 'inline-block', width: 8, height: 14, background: '#FF5A36', verticalAlign: 'middle', animation: 'blink 1.05s steps(1) infinite' }} />
        </div>
      </article>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import HudOverlay from './components/HudOverlay';
import MetaBar from './components/MetaBar';
import PostReader from './components/PostReader';
import { getPost } from './lib/posts';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import WorkSection from './sections/WorkSection';
import BlogSection from './sections/BlogSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

const SECTION_LABELS: Array<[id: string, label: string]> = [
  ['hero', '08.52° N / 76.94° E // EARTH'],
  ['about', 'MODULE 01 // ABOUT'],
  ['work', 'MODULE 02 // WORK'],
  ['blog', 'MODULE 03 // BLOG'],
  ['contact', 'MODULE 04 // CONTACT'],
  ['footer', '> SESSION END'],
];

/** Thin orange HUD line at the very top tracking overall scroll progress. */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? h.scrollTop / total : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 2,
        width: '100%',
        transform: `scaleX(${p})`,
        transformOrigin: 'left',
        background: '#FF5A36',
        zIndex: 60,
        pointerEvents: 'none',
      }}
    />
  );
}

/** Label of the section currently in view, for the meta bar. */
function useSectionLabel(): string {
  const [label, setLabel] = useState(SECTION_LABELS[0][1]);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      // at the very bottom the footer never crosses the threshold — force it
      if (window.scrollY + window.innerHeight >= h.scrollHeight - 2) {
        setLabel(SECTION_LABELS[SECTION_LABELS.length - 1][1]);
        return;
      }
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = SECTION_LABELS[0][1];
      for (const [id, l] of SECTION_LABELS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = l;
      }
      setLabel(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return label;
}

const slugFromHash = () =>
  window.location.hash.startsWith('#/blog/') ? decodeURIComponent(window.location.hash.slice('#/blog/'.length)) : null;

/** Slug of the markdown post opened via #/blog/<slug>, or null. */
function useOpenPost() {
  const [slug, setSlug] = useState<string | null>(slugFromHash);

  useEffect(() => {
    const onHash = () => setSlug(slugFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // drop the hash without scrolling the page back to top
  const close = useCallback(() => {
    history.pushState(null, '', window.location.pathname + window.location.search);
    setSlug(null);
  }, []);

  return { post: slug ? getPost(slug) : undefined, close };
}

export default function App() {
  const label = useSectionLabel();
  const { post, close } = useOpenPost();

  return (
    <div className="page">
      <CustomCursor />
      <ScrollProgress />
      <HudOverlay />
      <MetaBar center={label} />
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <BlogSection />
      <ContactSection />
      <FooterSection />
      {post && <PostReader post={post} onClose={close} />}
    </div>
  );
}

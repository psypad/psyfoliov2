import { useEffect, useRef } from 'react';

const HOVER_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, .cursor-hover';

/** Colours the cursor may adopt, in order of preference — orange wins unless it would vanish. */
const CURSOR_TOKENS = ['--signal-orange', '--paper', '--bg-void'] as const;
/** WCAG ratio below which the cursor is considered lost against what it sits on. */
const MIN_CONTRAST = 2.2;
/** Hit-testing the DOM costs a style flush, so sample at ~12Hz rather than every frame. */
const SAMPLE_MS = 80;
/** Only type big enough to fill the cursor's footprint counts as a clash — small labels would just make it flicker. */
const INK_MIN_FONT_PX = 28;

type RGB = [number, number, number];
type RGBA = [number, number, number, number];

function parseColor(input: string): RGBA | null {
  const s = input.trim();

  const hex = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (hex) {
    const h = hex[1].length <= 4 ? hex[1].replace(/./g, (c) => c + c) : hex[1];
    const n = parseInt(h.slice(0, 6), 16);
    if (!Number.isFinite(n)) return null;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  }

  const fn = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (fn) {
    const p = fn[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (p.length >= 3 && p.slice(0, 3).every(Number.isFinite)) {
      return [p[0], p[1], p[2], p.length > 3 && Number.isFinite(p[3]) ? p[3] : 1];
    }
  }

  return null;
}

function luminance([r, g, b]: RGB) {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: RGB, b: RGB) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Composite a translucent colour onto an opaque one. */
const flatten = (fg: RGBA, bg: RGB): RGB =>
  [0, 1, 2].map((i) => Math.round(fg[i] * fg[3] + bg[i] * (1 - fg[3]))) as RGB;

/** Walk ancestors, stacking translucent backgrounds until an opaque layer settles it. */
function backdropAt(el: Element | null, base: RGB): RGB {
  const layers: RGBA[] = [];
  for (let node: Element | null = el; node; node = node.parentElement) {
    const c = parseColor(getComputedStyle(node).backgroundColor);
    if (!c || c[3] === 0) continue;
    layers.push(c);
    if (c[3] === 1) break;
  }
  return layers.reduceRight<RGB>((under, layer) => flatten(layer, under), base);
}

/** The glyph colour the cursor is overlapping — only for display-sized text this element paints itself. */
function inkAt(el: Element | null): RGB | null {
  if (!el) return null;
  const paintsText = Array.from(el.childNodes).some(
    (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
  );
  if (!paintsText) return null;

  const style = getComputedStyle(el);
  if (parseFloat(style.fontSize) < INK_MIN_FONT_PX) return null;

  const c = parseColor(style.color);
  return c && c[3] > 0.35 ? [c[0], c[1], c[2]] : null;
}

/** Custom HUD cursor — a lagging corner-bracket square with a tight-tracking dot at its center. */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const squareRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.documentElement.classList.add('has-custom-cursor');

    const tokens = getComputedStyle(document.documentElement);
    const palette = CURSOR_TOKENS.map((token) => ({ token, rgb: parseColor(tokens.getPropertyValue(token)) }))
      .flatMap(({ token, rgb }) => (rgb ? [{ token, rgb: [rgb[0], rgb[1], rgb[2]] as RGB }] : []));
    const pageBase: RGB = palette.find((p) => p.token === '--bg-void')?.rgb ?? [0, 0, 0];

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const square = { x: pos.x, y: pos.y };
    const sampled = { x: NaN, y: NaN, at: 0 };
    let token = palette[0]?.token ?? '';
    let hovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      hovering = !!(e.target as Element).closest?.(HOVER_SELECTOR);
      squareRef.current?.classList.toggle('cursor-square--hover', hovering);
    };

    /** Keep the cursor legible: hold orange unless it's drowning, then take the clearest alternative. */
    const recolor = () => {
      const el = document.elementFromPoint(pos.x, pos.y);
      const backdrop = backdropAt(el, pageBase);
      const ink = inkAt(el);
      const score = (c: RGB) => Math.min(contrast(c, backdrop), ink ? contrast(c, ink) : Infinity);

      const next =
        score(palette[0].rgb) >= MIN_CONTRAST
          ? palette[0]
          : palette.reduce((best, cand) => (score(cand.rgb) > score(best.rgb) ? cand : best));

      if (next.token !== token) {
        token = next.token;
        rootRef.current?.style.setProperty('--cursor-color', `var(${token})`);
      }
    };

    const tick = () => {
      square.x += (pos.x - square.x) * 0.18;
      square.y += (pos.y - square.y) * 0.18;
      if (squareRef.current) {
        squareRef.current.style.transform =
          `translate(${square.x}px, ${square.y}px) translate(-50%, -50%) rotate(${hovering ? 45 : 0}deg)`;
      }

      const now = performance.now();
      if (palette.length > 1 && now - sampled.at > SAMPLE_MS && (pos.x !== sampled.x || pos.y !== sampled.y)) {
        Object.assign(sampled, { x: pos.x, y: pos.y, at: now });
        recolor();
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" ref={rootRef} className="custom-cursor-root">
      <div ref={squareRef} className="cursor-square">
        <span className="cursor-square__corner cursor-square__corner--tl" />
        <span className="cursor-square__corner cursor-square__corner--tr" />
        <span className="cursor-square__corner cursor-square__corner--bl" />
        <span className="cursor-square__corner cursor-square__corner--br" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}

import { useEffect, useRef } from 'react';

const HOVER_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, .cursor-hover';

/** Custom HUD cursor — a lagging corner-bracket square with a tight-tracking dot at its center. */
export default function CustomCursor() {
  const squareRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.documentElement.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const square = { x: pos.x, y: pos.y };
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

    const tick = () => {
      square.x += (pos.x - square.x) * 0.18;
      square.y += (pos.y - square.y) * 0.18;
      if (squareRef.current) {
        squareRef.current.style.transform =
          `translate(${square.x}px, ${square.y}px) translate(-50%, -50%) rotate(${hovering ? 45 : 0}deg)`;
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
    <div aria-hidden="true" className="custom-cursor-root">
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

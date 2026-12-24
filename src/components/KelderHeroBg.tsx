import { useEffect, useRef } from 'react';

/**
 * Kelder-inspired animated hero background:
 * deep-blue gradient + pulsing halftone dot field + self-drawing silk lines.
 * Original implementation using Canvas + SVG.
 */
export default function KelderHeroBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t / 1000;
      const gap = w < 700 ? 16 : 20;

      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const nx = x / w;
          const ny = y / h;
          // dots are strongest on the left / right flanks, quieter in the centre
          const side = Math.pow(Math.abs(nx - 0.5) * 2, 2.2);
          const dist = Math.hypot((nx - 0.5) * 1.25, (ny - 0.52) * 0.9);
          const wave = Math.sin(dist * 14 - time * 1.5);
          const pulse = wave * 0.5 + 0.5;
          const alpha = (0.06 + 0.85 * side) * (0.3 + 0.7 * pulse);
          if (alpha < 0.02) continue;
          const r = (0.75 + 1.8 * side) * (0.55 + 0.7 * pulse);
          ctx.beginPath();
          ctx.fillStyle = `rgba(155, 198, 255, ${alpha.toFixed(3)})`;
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="kelder-bg" aria-hidden="true">
      <div className="kelder-bg__glow kelder-bg__glow--l" />
      <div className="kelder-bg__glow kelder-bg__glow--r" />
      <canvas ref={canvasRef} className="kelder-bg__dots" />
      <svg
        className="kelder-bg__silk"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="kelderSilkA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5ea0ff" stopOpacity="0" />
            <stop offset="45%" stopColor="#cfe2ff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8d7bff" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="kelderSilkB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7fb3ff" stopOpacity="0.1" />
            <stop offset="60%" stopColor="#e8f1ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9d8cff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kelderSilkC" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4b8cff" stopOpacity="0" />
            <stop offset="50%" stopColor="#9fc4ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7a6bff" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          className="silk silk--1"
          stroke="url(#kelderSilkA)"
          d="M-120 650 C 240 430, 430 760, 760 540 S 1220 300, 1580 430"
        />
        <path
          className="silk silk--2"
          stroke="url(#kelderSilkB)"
          d="M-120 250 C 300 100, 560 380, 860 200 S 1300 70, 1580 220"
        />
        <path
          className="silk silk--3"
          stroke="url(#kelderSilkC)"
          d="M180 980 C 420 760, 640 880, 880 700 S 1280 560, 1560 690"
        />
      </svg>
    </div>
  );
}

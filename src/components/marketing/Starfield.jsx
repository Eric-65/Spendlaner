import { useEffect, useRef } from 'react';

/**
 * Lightweight 2D canvas starfield. Capped at 60 fps, paused when off-screen
 * or the tab is hidden, static when the user prefers reduced motion.
 */
export default function Starfield({ className, density = 0.00018 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(w * h * density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.2,
        a: Math.random() * 0.7 + 0.2,
        v: Math.random() * 0.015 + 0.004,
        t: Math.random() * Math.PI * 2,
      }));
      draw(0);
    };

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.x -= s.v * dt;
        if (s.x < 0) s.x += w;
        s.t += dt * 0.001;
        ctx.globalAlpha = s.a * (0.75 + 0.25 * Math.sin(s.t));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      }
    };

    const loop = (time) => {
      raf = requestAnimationFrame(loop);
      const dt = time - last;
      if (dt < 1000 / 61) return;
      last = time;
      draw(Math.min(dt, 50));
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    resize();
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [density]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

import { useRef } from 'react';

/**
 * Wraps children in a 3D "tilt" effect — the element rotates toward the
 * cursor using perspective transforms. Falls back to a static render on
 * touch devices (no mousemove events there).
 */
export default function Tilt({ children, max = 9, scale = 1.02, className = '' }) {
  const ref = useRef(null);
  const raf = useRef(0);

  const apply = (rx, ry) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
    });
  };

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    apply((0.5 - py) * max, (px - 0.5) * max);
  };

  const onLeave = () => apply(0, 0);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.22s cubic-bezier(0.22, 0.61, 0.36, 1)',
        willChange: 'transform',
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}

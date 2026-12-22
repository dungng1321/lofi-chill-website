import { useEffect, useRef } from 'react';
import styles from './Rain.module.scss';

interface IDrop {
  x: number;
  y: number;
  // 0 is far away, 1 is close: closer drops are longer, faster and brighter
  depth: number;
}

const MAX_DROPS = 500;
const SLANT = 0.12;

// Rain drawn over a scene that has no rainy video. Intensity is 0 to 100.
const Rain = ({ intensity }: { intensity: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latest = useRef(intensity);
  useEffect(() => {
    latest.current = intensity;
  });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Positions are fractions of the screen, so resizing needs no new drops
    const drops: IDrop[] = Array.from({ length: MAX_DROPS }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: Math.random() ** 2,
    }));
    const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.1);
      last = now;
      const { clientWidth: width, clientHeight: height } = canvas;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.clearRect(0, 0, width, height);
      context.lineCap = 'round';

      const count = MAX_DROPS * (0.25 + 0.75 * (latest.current / 100));
      drops.slice(0, count).forEach((drop) => {
        const { depth } = drop;
        drop.y += seconds * (0.9 + depth * 0.9);
        if (drop.y > 1.1) {
          drop.y = -0.1;
          drop.x = Math.random();
        }
        const length = height * (0.02 + depth * 0.04);
        // The start is off to the right, so the slant covers the whole width
        const x = drop.x * width * (1 + SLANT) - drop.y * height * SLANT;
        const y = drop.y * height;
        context.strokeStyle = `rgba(200, 220, 240, ${0.18 + depth * 0.32})`;
        context.lineWidth = 0.8 + depth * 1.2;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x - length * SLANT, y + length);
        context.stroke();
      });
      if (!isStill) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvasRef} className={styles.rain} data-rain />;
};

export default Rain;

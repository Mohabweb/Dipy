import { useEffect, useRef, type ReactNode } from 'react';
import { isLowEndDevice, prefersReducedMotion } from '../../utils/devicePerf';

interface ClickSparkProps {
  children: ReactNode;
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
}

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

/**
 * React Bits ClickSpark (TS-CSS) — 2D canvas particle burst on click.
 * Uses 2D context (not WebGL) to keep the single-WebGL-canvas budget intact.
 */
export function ClickSpark({
  children,
  sparkColor = '#F47B20',
  sparkSize = 11,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 420
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);

  const disabled = prefersReducedMotion() || isLowEndDevice();

  useEffect(() => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const ctx = canvas.getContext('2d');
    if (!ctx) return () => ro.disconnect();

    let rafId = 0;
    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime;
        if (elapsed >= duration) return false;

        const progress = elapsed / duration;
        const ease = progress * (2 - progress);
        const dist = ease * sparkRadius;
        const len = sparkSize * (1 - ease);

        const x1 = spark.x + dist * Math.cos(spark.angle);
        const y1 = spark.y + dist * Math.sin(spark.angle);
        const x2 = spark.x + (dist + len) * Math.cos(spark.angle);
        const y2 = spark.y + (dist + len) * Math.sin(spark.angle);

        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });

      if (sparksRef.current.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x,
          y,
          angle: (2 * Math.PI * i) / sparkCount,
          startTime: now
        });
      }
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    parent.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      ro.disconnect();
      parent.removeEventListener('pointerdown', onPointerDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [disabled, duration, sparkColor, sparkCount, sparkRadius, sparkSize]);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {!disabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 5
          }}
        />
      )}
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  spin: number;
  rune: boolean;
};

export default function FeatherSpellTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let animationFrame = 0;
    let previousX: number | null = null;
    let previousY: number | null = null;
    const sparks: Spark[] = [];

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const addSpark = (x: number, y: number, strength: number, rune = false) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.12 + Math.random() * 0.38 + strength * 0.025;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.14,
        life: rune ? 34 : 24 + Math.random() * 22,
        maxLife: rune ? 34 : 46,
        size: rune ? 3.5 : 0.55 + Math.random() * 1.15,
        spin: (Math.random() - 0.5) * 0.12,
        rune,
      });
      if (sparks.length > 58) sparks.shift();
    };

    const onMove = (event: MouseEvent) => {
      if (previousX === null || previousY === null) {
        previousX = event.clientX;
        previousY = event.clientY;
        return;
      }
      const dx = event.clientX - previousX;
      const dy = event.clientY - previousY;
      const distance = Math.hypot(dx, dy);
      const steps = Math.min(5, Math.max(1, Math.floor(distance / 11)));
      for (let step = 0; step < steps; step += 1) {
        const progress = step / steps;
        const x = previousX + dx * progress;
        const y = previousY + dy * progress;
        addSpark(x, y, distance);
        if (Math.random() < 0.035) addSpark(x, y, distance, true);
      }
      previousX = event.clientX;
      previousY = event.clientY;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        spark.life -= 1;
        if (spark.life <= 0) {
          sparks.splice(index, 1);
          continue;
        }
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.985;
        spark.vy -= 0.004;
        const alpha = Math.min(1, spark.life / Math.min(18, spark.maxLife));

        context.save();
        context.translate(spark.x, spark.y);
        context.rotate(spark.spin * (spark.maxLife - spark.life));
        if (spark.rune) {
          context.strokeStyle = `rgba(238, 199, 112, ${alpha * 0.28})`;
          context.lineWidth = 0.8;
          context.beginPath();
          context.arc(0, 0, spark.size, 0, Math.PI * 1.55);
          context.moveTo(-2, -1);
          context.lineTo(2, 1);
          context.stroke();
        } else {
          const glow = context.createRadialGradient(0, 0, 0, 0, 0, spark.size * 3.6);
          glow.addColorStop(0, `rgba(255, 239, 164, ${alpha * 0.68})`);
          glow.addColorStop(0.28, `rgba(222, 173, 78, ${alpha * 0.42})`);
          glow.addColorStop(1, "rgba(167, 117, 45, 0)");
          context.fillStyle = glow;
          context.beginPath();
          context.arc(0, 0, spark.size * 3.6, 0, Math.PI * 2);
          context.fill();
        }
        context.restore();
      }

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="feather-spell-trail" aria-hidden="true" />;
}

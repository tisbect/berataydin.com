"use client";

import { useEffect, useRef, useState } from "react";

export const SNOW_STORAGE_KEY = "site-snow";
export const SNOW_EVENT_NAME = "site-snow-change";

export function readSnowPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(SNOW_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSnowPreference(enabled: boolean) {
  try {
    window.localStorage.setItem(SNOW_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Ignore storage quota or private mode restrictions
  }
  document.documentElement.classList.toggle("snow-on", enabled);
  window.dispatchEvent(
    new CustomEvent<boolean>(SNOW_EVENT_NAME, { detail: enabled }),
  );
}

type Flake = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2;
};

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const roll = Math.random();
  const layer: 0 | 1 | 2 = roll < 0.5 ? 0 : roll < 0.84 ? 1 : 2;

  const radius =
    layer === 0
      ? 0.8 + Math.random() * 0.85
      : layer === 1
        ? 1.55 + Math.random() * 1.05
        : 2.45 + Math.random() * 1.1;

  const speedY =
    layer === 0
      ? 0.25 + Math.random() * 0.22
      : layer === 1
        ? 0.5 + Math.random() * 0.34
        : 0.82 + Math.random() * 0.42;

  const opacity =
    layer === 0
      ? 0.22 + Math.random() * 0.22
      : layer === 1
        ? 0.42 + Math.random() * 0.28
        : 0.64 + Math.random() * 0.25;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 3 - Math.random() * 24,
    radius,
    speedY,
    driftAmp: 0.14 + Math.random() * (layer === 2 ? 0.42 : 0.28),
    driftFreq: 0.004 + Math.random() * 0.008,
    phase: Math.random() * Math.PI * 2,
    opacity,
    layer,
  };
}

export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => {
      const active = readSnowPreference();
      document.documentElement.classList.toggle("snow-on", active);
      setEnabled(active);
    };

    sync();

    const handleCustom = (event: Event) => {
      const detail = (event as CustomEvent<boolean>).detail;
      setEnabled(typeof detail === "boolean" ? detail : readSnowPreference());
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === SNOW_STORAGE_KEY) sync();
    };

    window.addEventListener(SNOW_EVENT_NAME, handleCustom);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(SNOW_EVENT_NAME, handleCustom);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];
    let frameId = 0;
    let lastTime = performance.now();
    let tick = 0;

    const getFlakeCount = (viewportWidth: number) => {
      if (viewportWidth < 640) return 38;
      if (viewportWidth < 1024) return 60;
      return 86;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true),
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    resize();

    const draw = (now: number) => {
      const delta = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;
      tick += delta;

      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.classList.contains("light");
      const baseRgb = isLight ? "96, 152, 186" : "232, 245, 255";

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY * delta;
        flake.x +=
          Math.sin(tick * flake.driftFreq + flake.phase) *
          flake.driftAmp *
          delta;

        if (flake.y > height + flake.radius * 3) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (flake.x > width + flake.radius * 2) {
          flake.x = -flake.radius * 2;
        } else if (flake.x < -flake.radius * 2) {
          flake.x = width + flake.radius * 2;
        }

        const alpha = isLight ? flake.opacity * 0.65 : flake.opacity;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (frameId !== 0 || document.visibilityState === "hidden") return;
      lastTime = performance.now();
      frameId = window.requestAnimationFrame(draw);
    };

    const stopLoop = () => {
      if (frameId === 0) return;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        stopLoop();
      } else {
        startLoop();
      }
    };

    startLoop();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="site-snow-canvas"
      aria-hidden="true"
    />
  );
}

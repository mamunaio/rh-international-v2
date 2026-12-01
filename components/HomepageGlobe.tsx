"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { globeLand, globeProjection, spherePoint } from "@/lib/globe-projection";
import styles from "./HomepageGlobe.module.css";

const graticule = [-60, -30, 0, 30, 60].map((latitude) =>
  Array.from({ length: 91 }, (_, i) => spherePoint(latitude, i * 4 - 180)),
);

function paintGlobe(ctx: CanvasRenderingContext2D, size: number, longitude: number) {
  const center = size / 2;
  const radius = size * 0.41;
  const project = globeProjection({ lat: 22, lon: longitude }, center, center, radius);
  ctx.clearRect(0, 0, size, size);

  const atmosphere = ctx.createRadialGradient(center, center, radius * 0.8, center, center, radius * 1.16);
  atmosphere.addColorStop(0, "transparent");
  atmosphere.addColorStop(0.53, "#56d9fc80");
  atmosphere.addColorStop(0.72, "#379acb26");
  atmosphere.addColorStop(1, "transparent");
  ctx.fillStyle = atmosphere;
  ctx.fillRect(0, 0, size, size);

  const ocean = ctx.createRadialGradient(center + radius * 0.3, center - radius * 0.36, 0, center, center, radius);
  ocean.addColorStop(0, "#184e78");
  ocean.addColorStop(0.68, "#0e3254");
  ocean.addColorStop(1, "#0a1d36");
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.fillStyle = ocean;
  ctx.fill();
  ctx.strokeStyle = "#6ddbf5b3";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  for (const parallel of graticule) {
    let previousVisible = false;
    for (const point of parallel) {
      const { x, y, depth } = project(point);
      const visible = depth > 0.03;
      if (visible && previousVisible) ctx.lineTo(x, y);
      else if (visible) ctx.moveTo(x, y);
      previousVisible = visible;
    }
  }
  ctx.strokeStyle = "#53c1e535";
  ctx.lineWidth = 1;
  ctx.stroke();

  const dotRadius = Math.max(0.8, size * 0.0024);
  ctx.fillStyle = "#8ceaff";
  for (const point of globeLand) {
    const { x, y, depth } = project(point);
    if (depth <= 0.03) continue;
    ctx.globalAlpha = 0.2 + depth * 0.55;
    ctx.fillRect(x - dotRadius, y - dotRadius, dotRadius * 2, dotRadius * 2);
  }
  ctx.globalAlpha = 1;
}

export default function HomepageGlobe({ pageRef }: { pageRef: RefObject<HTMLDivElement> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tone, setTone] = useState("hero");

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const sections = Array.from(page.querySelectorAll<HTMLElement>("[data-home-tone]"));
    let frame: number | undefined;
    const updateTone = () => {
      frame = undefined;
      const cursor = window.innerHeight * 0.48;
      const current = sections.find((section) => section.getBoundingClientRect().bottom > cursor);
      setTone(current?.dataset.homeTone ?? "contact");
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateTone);
    };

    const resize = new ResizeObserver(scheduleUpdate);
    resize.observe(page);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateTone();

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pageRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let longitude = 67;
    let lastFrame = 0;
    let frame: number | undefined;
    let size = 0;

    const paint = () => {
      if (size > 0) paintGlobe(ctx, size, longitude);
    };

    const animate = (time: number) => {
      if (time - lastFrame >= 40) {
        longitude = (longitude + Math.min(time - lastFrame, 64) * 0.0045) % 360;
        lastFrame = time;
        paint();
      }
      frame = requestAnimationFrame(animate);
    };

    const updateAnimation = () => {
      const shouldRun = !preference.matches && document.visibilityState === "visible";
      if (shouldRun && frame === undefined) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(animate);
      } else if (!shouldRun && frame !== undefined) {
        cancelAnimationFrame(frame);
        frame = undefined;
      }
    };

    const resize = new ResizeObserver(([entry]) => {
      const density = Math.min(window.devicePixelRatio || 1, 1.25);
      size = Math.floor(entry.contentRect.width * density);
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }
      paint();
    });

    resize.observe(canvas);
    updateAnimation();
    preference.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resize.disconnect();
      preference.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
    };
  }, []);

  return (
    <div aria-hidden="true" className={styles.layer} data-background-tone={tone}>
      <canvas ref={canvasRef} className={styles.globe} />
    </div>
  );
}

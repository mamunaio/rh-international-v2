"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Pause, Play } from "lucide-react";
import { globeLand, globeProjection, spherePoint, type GlobePoint, type GlobeView } from "@/lib/globe-projection";
import { cn } from "@/lib/utils";

const locations = [
  { city: "Dhaka", country: "Bangladesh", role: "Head Office", slug: "bangladesh", lat: 23.81, lon: 90.41 },
  { city: "Dubai", country: "UAE", role: "Branch Office", slug: "uae", lat: 25.2, lon: 55.27 },
  { city: "Austin", country: "USA", role: "Corporate Office", slug: "usa", lat: 30.27, lon: -97.74 },
  { city: "Gazipur", country: "Bangladesh", role: "Zone Office", slug: "bangladesh", lat: 24, lon: 90.42 },
  { city: "Lisbon", country: "Portugal", role: "Visa & Travel Advisory", slug: "portugal", lat: 38.72, lon: -9.14 },
  { city: "Madrid", country: "Spain", role: "Visa & Travel Advisory", slug: "spain", lat: 40.42, lon: -3.7 },
  { city: "Copenhagen", country: "Denmark", role: "Visa & Travel Advisory", slug: "denmark", lat: 55.68, lon: 12.57 },
] as const;

type Location = (typeof locations)[number];

const initialView = { lat: 24, lon: 70 };

const locationPoints = locations.map(({ lat, lon }) => spherePoint(lat, lon));
const asiaArc = Array.from({ length: 33 }, (_, i) => {
  const amount = i / 32;
  const [x, y, z] = locationPoints[0].map((value, axis) => value * (1 - amount) + locationPoints[1][axis] * amount);
  const scale = 1.015 / Math.hypot(x, y, z);
  return [x * scale, y * scale, z * scale] as GlobePoint;
});

function drawGlobe(canvas: HTMLCanvasElement, width: number, height: number, view: GlobeView, selected: Location) {
  const ctx = canvas.getContext("2d");
  if (!ctx || width === 0 || height === 0) return;

  const density = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * density);
  const pixelHeight = Math.round(height * density);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  ctx.setTransform(density, 0, 0, density, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.43;
  const project = globeProjection(view, cx, cy, radius);

  const ocean = ctx.createRadialGradient(cx - radius * 0.28, cy - radius * 0.34, 0, cx, cy, radius);
  ocean.addColorStop(0, "#194363");
  ocean.addColorStop(0.75, "#102942");
  ocean.addColorStop(1, "#081727");
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = ocean;
  ctx.fill();
  ctx.strokeStyle = "#6ecdf773";
  ctx.lineWidth = 1;
  ctx.stroke();

  const dotSize = Math.max(1.15, radius / 118);
  ctx.fillStyle = "#78bcd4";
  for (const point of globeLand) {
    const pos = project(point);
    if (pos.depth <= 0.025) continue;
    ctx.globalAlpha = 0.25 + pos.depth * 0.51;
    ctx.fillRect(pos.x - dotSize / 2, pos.y - dotSize / 2, dotSize, dotSize);
  }
  ctx.globalAlpha = 1;

  ctx.beginPath();
  let previousVisible = false;
  for (const point of asiaArc) {
    const pos = project(point);
    const visible = pos.depth > 0.12;
    if (visible && previousVisible) ctx.lineTo(pos.x, pos.y);
    else if (visible) ctx.moveTo(pos.x, pos.y);
    previousVisible = visible;
  }
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#8af4dc";
  ctx.stroke();
  ctx.setLineDash([]);

  locations.forEach((location, index) => {
    if (location.city === "Gazipur" && selected.city !== "Gazipur") return;
    if (location.city === "Dhaka" && selected.city === "Gazipur") return;
    const pos = project(locationPoints[index]);
    if (pos.depth < 0.08) return;
    const active = location === selected;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, active ? 8 : 5, 0, Math.PI * 2);
    ctx.fillStyle = active ? "#86ffe75c" : "#63b8ff4d";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, active ? 4 : 2.7, 0, Math.PI * 2);
    ctx.fillStyle = active ? "#b9ffee" : "#9bd3ff";
    ctx.fill();

    if (!active && index > 1) return;
    ctx.font = "600 12px Inter, system-ui, sans-serif";
    ctx.textBaseline = "middle";
    const labelWidth = ctx.measureText(location.city).width;
    const labelX = pos.x + labelWidth + 15 < width ? pos.x + 10 : pos.x - labelWidth - 10;
    const labelY = pos.y + (location.city === "Dubai" ? -13 : 13);
    ctx.strokeStyle = "#081727";
    ctx.lineWidth = 3;
    ctx.strokeText(location.city, labelX, labelY);
    ctx.fillStyle = "#e7ebef";
    ctx.fillText(location.city, labelX, labelY);
  });
}

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px_4px_10px_4px] border border-border bg-background/70 px-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10";

export default function MarketGlobe({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h2" : "h3";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number; view: GlobeView } | null>(null);
  const [view, setView] = useState(initialView);
  const [selected, setSelected] = useState<Location>(locations[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    resize.observe(canvas);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (canvasRef.current) drawGlobe(canvasRef.current, size.width, size.height, view, selected);
  }, [size, view, selected]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !motionAllowed || !inView) return;

    let frameId: number;
    let lastFrame = performance.now() + 1600;
    const rotate = (time: number) => {
      const elapsed = time - lastFrame;
      if (elapsed >= 32) {
        lastFrame = time;
        const turn = Math.min(elapsed, 64) * 0.0035;
        setView((current) => ({ ...current, lon: (current.lon + turn) % 360 }));
      }
      frameId = requestAnimationFrame(rotate);
    };
    frameId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(frameId);
  }, [inView, isPlaying, motionAllowed]);

  function rotateManually(degrees: number) {
    setIsPlaying(false);
    setView((current) => ({ ...current, lon: current.lon + degrees }));
  }

  function startDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    setIsPlaying(false);
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, view };
    setIsDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || !drag.current) return;
    const { x, y, view: start } = drag.current;
    setView({
      lon: start.lon - (event.clientX - x) * 0.45,
      lat: Math.max(-75, Math.min(75, start.lat + (event.clientY - y) * 0.4)),
    });
  }

  function endDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary) return;
    drag.current = null;
    setIsDragging(false);
  }

  return (
    <div data-home-card="steady" className="relative isolate mb-8 grid overflow-hidden rounded-[24px_8px_24px_8px] border border-border/80 bg-card shadow-xl lg:mb-12 lg:grid-cols-[1fr_1.15fr]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,#6abbd033,transparent_57%)] lg:bg-[radial-gradient(ellipse_at_78%_44%,#5ba6c440,transparent_58%)] dark:bg-[radial-gradient(ellipse_at_50%_15%,#204a65a6,transparent_57%)] dark:lg:bg-[radial-gradient(ellipse_at_78%_44%,#204a65a6,transparent_58%)]" />
      <div className="flex min-w-0 flex-col items-center justify-center px-2 pb-4 pt-3 lg:col-start-2 lg:row-start-1 lg:pb-7 lg:pt-4">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("aspect-square w-full max-w-[17rem] touch-pan-y select-none opacity-85 sm:max-w-[21rem] lg:max-w-[32rem] lg:opacity-100", isDragging ? "cursor-grabbing" : "cursor-grab")}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        />
        <div className="flex items-center gap-2">
          <button data-home-button="" type="button" aria-label="Rotate globe left" className={cn(action, focus, "w-11 p-0")} onClick={() => rotateManually(-30)}>
            <ArrowLeft aria-hidden="true" size={17} />
          </button>
          <button data-home-button="" type="button" aria-label="Rotate globe right" className={cn(action, focus, "w-11 p-0")} onClick={() => rotateManually(30)}>
            <ArrowRight aria-hidden="true" size={17} />
          </button>
          {motionAllowed && (
            <button
              type="button"
              data-home-button=""
              aria-label={isPlaying ? "Pause globe rotation" : "Play globe rotation"}
              className={cn(action, focus, "w-11 p-0")}
              onClick={() => setIsPlaying((playing) => !playing)}
            >
              {isPlaying ? <Pause aria-hidden="true" size={17} /> : <Play aria-hidden="true" size={17} />}
            </button>
          )}
          <button data-home-button="" type="button" className={cn(action, focus)} onClick={() => { setIsPlaying(false); setSelected(locations[0]); setView(initialView); }}>
            Reset view
          </button>
        </div>
      </div>
      <div className="min-w-0 border-t border-border/70 p-4 sm:p-7 lg:col-start-1 lg:row-start-1 lg:self-center lg:border-t-0 lg:p-9">
        <Heading className="text-2xl font-bold tracking-tight text-foreground">Explore our <span className={standalone ? "text-gradient-cyan" : undefined}>markets</span></Heading>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Drag the globe or choose a location to bring it into view.</p>
        <ul className="mt-5 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
          {locations.map((location) => (
            <li key={location.city}>
              <button
                type="button"
                data-home-control=""
                aria-pressed={location === selected}
                className={cn(action, focus, "w-full justify-start text-left", location === selected && "border-primary/70 bg-primary/10")}
                onClick={() => { setIsPlaying(false); setSelected(location); setView({ lat: location.lat, lon: location.lon }); }}
              >
                <MapPin aria-hidden="true" size={15} className="shrink-0 text-primary" /> {location.city}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5 border-t border-border pt-4" aria-live="polite">
          <p className="font-bold text-foreground">{selected.city}, {selected.country}</p>
          <p className="mt-1 text-sm text-muted-foreground">{selected.role}</p>
          <Link href={"/countries/" + selected.slug} className={cn("mt-2 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary hover:underline", focus)}>
            Explore {selected.country} <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

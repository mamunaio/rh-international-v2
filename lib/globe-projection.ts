import landRows from "@/data/global-presence-land.json";

export type GlobeView = { lat: number; lon: number };
export type GlobePoint = [number, number, number];

const radians = Math.PI / 180;

export function spherePoint(lat: number, lon: number): GlobePoint {
  const parallel = Math.cos(lat * radians);
  return [parallel * Math.cos(lon * radians), parallel * Math.sin(lon * radians), Math.sin(lat * radians)];
}

// Equirectangular land grid sampled from the repository's dotted-map data.
export const globeLand = landRows.flatMap((row, y) =>
  row.map((x) => spherePoint(90 - y * 180 / 84, x * 360 / 168 - 180)),
);

export function globeProjection(view: GlobeView, cx: number, cy: number, radius: number) {
  const sinLat = Math.sin(view.lat * radians);
  const cosLat = Math.cos(view.lat * radians);
  const sinLon = Math.sin(view.lon * radians);
  const cosLon = Math.cos(view.lon * radians);

  return ([x, y, z]: GlobePoint) => {
    const face = x * cosLon + y * sinLon;
    return {
      x: cx + radius * (y * cosLon - x * sinLon),
      y: cy - radius * (z * cosLat - face * sinLat),
      depth: z * sinLat + face * cosLat,
    };
  };
}

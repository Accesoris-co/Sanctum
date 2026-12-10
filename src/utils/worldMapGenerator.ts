import { OCEAN_REGION, WORLD_REGIONS } from '../data/worldRegions';
import { Coordinates, WorldRegion } from '../types/sanctum';

interface LandBlob {
  regionId: string;
  lat: number;
  lng: number;
  rx: number;
  ry: number;
  rot: number;
  seed: number;
  roughness: number;
}

// Carefully sculpted landmasses for each of the 7 Sanctum regions
const LAND_BLOBS: LandBlob[] = [
  // Kuroshio Archipelago (East)
  { regionId: 'kuroshio', lat: 34, lng: 138, rx: 14, ry: 9, rot: -0.4, seed: 11, roughness: 0.35 },
  { regionId: 'kuroshio', lat: 23, lng: 126, rx: 9, ry: 7, rot: 0.3, seed: 12, roughness: 0.4 },
  { regionId: 'kuroshio', lat: 40, lng: 148, rx: 8, ry: 6, rot: -0.2, seed: 13, roughness: 0.35 },
  { regionId: 'kuroshio', lat: 15, lng: 118, rx: 7, ry: 5, rot: 0.5, seed: 14, roughness: 0.4 },

  // Kirimine Highlands (Northern-Central West)
  { regionId: 'kirimine', lat: 46, lng: 18, rx: 24, ry: 14, rot: 0.15, seed: 21, roughness: 0.32 },
  { regionId: 'kirimine', lat: 38, lng: 35, rx: 16, ry: 10, rot: -0.2, seed: 22, roughness: 0.28 },
  { regionId: 'kirimine', lat: 52, lng: 0, rx: 12, ry: 8, rot: 0.4, seed: 23, roughness: 0.34 },

  // Verdant Basin of Midori (Central-East Tropics)
  { regionId: 'midori', lat: 6, lng: 86, rx: 22, ry: 14, rot: -0.15, seed: 31, roughness: 0.3 },
  { regionId: 'midori', lat: -8, lng: 76, rx: 14, ry: 10, rot: 0.25, seed: 32, roughness: 0.34 },
  { regionId: 'midori', lat: 14, lng: 100, rx: 12, ry: 9, rot: -0.3, seed: 33, roughness: 0.36 },

  // Sands of Shirahama (Central-South West)
  { regionId: 'shirasabaku', lat: 14, lng: 20, rx: 24, ry: 14, rot: 0.08, seed: 41, roughness: 0.24 },
  { regionId: 'shirasabaku', lat: 2, lng: 10, rx: 14, ry: 11, rot: -0.25, seed: 42, roughness: 0.28 },
  { regionId: 'shirasabaku', lat: 20, lng: 42, rx: 13, ry: 9, rot: 0.2, seed: 43, roughness: 0.25 },

  // Solstice Coast / Shiten (Far West)
  { regionId: 'shiten', lat: 20, lng: -92, rx: 20, ry: 14, rot: -0.35, seed: 51, roughness: 0.33 },
  { regionId: 'shiten', lat: 2, lng: -80, rx: 15, ry: 12, rot: 0.2, seed: 52, roughness: 0.35 },
  { regionId: 'shiten', lat: -16, lng: -68, rx: 14, ry: 14, rot: -0.15, seed: 53, roughness: 0.32 },
  { regionId: 'shiten', lat: 34, lng: -108, rx: 14, ry: 9, rot: 0.3, seed: 54, roughness: 0.35 },

  // Frosthaven Crown / Hyokan (Far North)
  { regionId: 'hyokan', lat: 70, lng: -36, rx: 32, ry: 10, rot: 0.05, seed: 61, roughness: 0.36 },
  { regionId: 'hyokan', lat: 66, lng: 64, rx: 28, ry: 9, rot: -0.05, seed: 62, roughness: 0.36 },
  { regionId: 'hyokan', lat: 72, lng: -130, rx: 24, ry: 8, rot: 0.1, seed: 63, roughness: 0.35 },

  // Abyssal Atolls / Shinen (Far South)
  { regionId: 'shinen', lat: -35, lng: 140, rx: 16, ry: 10, rot: -0.2, seed: 71, roughness: 0.42 },
  { regionId: 'shinen', lat: -42, lng: 122, rx: 9, ry: 6, rot: 0.3, seed: 72, roughness: 0.45 },
  { regionId: 'shinen', lat: -38, lng: -140, rx: 11, ry: 7, rot: 0.15, seed: 73, roughness: 0.42 },
  { regionId: 'shinen', lat: -44, lng: -24, rx: 10, ry: 6, rot: -0.3, seed: 74, roughness: 0.42 },
];

function hashNoise(angle: number, seed: number): number {
  return (
    Math.sin(angle * 3 + seed * 1.7) * 0.45 +
    Math.cos(angle * 5 - seed * 2.3) * 0.3 +
    Math.sin(angle * 9 + seed * 4.1) * 0.25
  );
}

function evaluateBlobField(lat: number, lng: number, blob: LandBlob): number {
  let dLng = lng - blob.lng;
  if (dLng > 180) dLng -= 360;
  if (dLng < -180) dLng += 360;
  const dLat = lat - blob.lat;

  const cosR = Math.cos(blob.rot);
  const sinR = Math.sin(blob.rot);
  const x = dLng * cosR - dLat * sinR;
  const y = dLng * sinR + dLat * cosR;

  const nx = x / blob.rx;
  const ny = y / blob.ry;
  const dist = Math.sqrt(nx * nx + ny * ny);
  if (dist > 1.6) return 0;

  const angle = Math.atan2(ny, nx);
  const wobble = 1 + hashNoise(angle, blob.seed) * blob.roughness;
  return wobble - dist;
}

export function identifyLocation(coords: Coordinates): {
  region: WorldRegion;
  isLand: boolean;
  subLocation: string;
} {
  let bestVal = -999;
  let bestRegionId: string | null = null;

  for (const blob of LAND_BLOBS) {
    const val = evaluateBlobField(coords.lat, coords.lng, blob);
    if (val > bestVal) {
      bestVal = val;
      bestRegionId = blob.regionId;
    }
  }

  const isLand = bestVal > 0.04;

  if (isLand && bestRegionId) {
    const region =
      WORLD_REGIONS.find((r) => r.id === bestRegionId) ?? OCEAN_REGION;
    const subLocation = findNearestLandmarkLabel(coords, region);
    return { region, isLand: true, subLocation };
  }

  // Ocean, but find nearest region for context
  let nearest = WORLD_REGIONS[0];
  let minD = Infinity;
  for (const r of WORLD_REGIONS) {
    const d = Math.hypot(coords.lat - r.center.lat, coords.lng - r.center.lng);
    if (d < minD) {
      minD = d;
      nearest = r;
    }
  }

  return {
    region: OCEAN_REGION,
    isLand: false,
    subLocation: `Perairan dekat ${nearest.name}`,
  };
}

function findNearestLandmarkLabel(
  coords: Coordinates,
  region: WorldRegion
): string {
  if (region.landmarks.length === 0) return region.name;
  let best = region.landmarks[0];
  let bestDist = Infinity;

  for (const lm of region.landmarks) {
    const d = Math.hypot(coords.lat - lm.lat, coords.lng - lm.lng);
    if (d < bestDist) {
      bestDist = d;
      best = lm;
    }
  }

  if (bestDist < 5) {
    return `${best.name} (${best.japanese})`;
  }
  return `Sekitar ${best.name} (${best.japanese})`;
}

export interface GeneratedWorldTextures {
  colorCanvas: HTMLCanvasElement;
  bumpCanvas: HTMLCanvasElement;
}

/**
 * Generates an illustrated Japanese Washi & Sumi-e cartographic world map
 * in equirectangular projection (2048x1024) for the 3D globe.
 */
export function generateWorldTextures(
  width = 2048,
  height = 1024
): GeneratedWorldTextures {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  // 1. Base Washi Ocean Background
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#DFD8C8');
  oceanGrad.addColorStop(0.5, '#EAE2D0');
  oceanGrad.addColorStop(1, '#DDD4C0');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, width, height);

  // Subtle Washi paper fiber texture
  ctx.fillStyle = 'rgba(72, 60, 44, 0.025)';
  for (let i = 0; i < 6500; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * width;
    const py = Math.abs(y) * height;
    ctx.fillRect(px, py, 2 + (i % 4), 1);
  }

  // 2. Traditional Japanese Seigaiha-inspired subtle wave arcs on ocean
  ctx.strokeStyle = 'rgba(58, 52, 44, 0.055)';
  ctx.lineWidth = 1;
  for (let y = 40; y < height; y += 64) {
    for (let x = (y % 128 === 0 ? 0 : 32); x < width; x += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 22, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }

  // 3. Cartographic Latitude / Longitude Graticule
  ctx.strokeStyle = 'rgba(45, 39, 34, 0.11)';
  ctx.lineWidth = 1;
  for (let lng = -180; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  // Equator double line
  ctx.strokeStyle = 'rgba(180, 70, 50, 0.18)';
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 4. Sea Trade / Story Routes (Dashed Ink Lines)
  const seaRoutes: [Coordinates, Coordinates][] = [
    [{ lat: 33, lng: 138 }, { lat: 8, lng: 92 }],
    [{ lat: 8, lng: 92 }, { lat: 16, lng: 22 }],
    [{ lat: 16, lng: 22 }, { lat: 46, lng: 18 }],
    [{ lat: 46, lng: 18 }, { lat: 22, lng: -94 }],
    [{ lat: 22, lng: -94 }, { lat: -34, lng: 146 }],
    [{ lat: 48, lng: 14 }, { lat: 70, lng: -36 }],
  ];
  ctx.strokeStyle = 'rgba(160, 62, 44, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 7]);
  for (const [a, b] of seaRoutes) {
    const ax = ((a.lng + 180) / 360) * width;
    const ay = ((90 - a.lat) / 180) * height;
    const bx = ((b.lng + 180) / 360) * width;
    const by = ((90 - b.lat) / 180) * height;
    if (Math.abs(ax - bx) < width * 0.55) {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(
        (ax + bx) / 2,
        (ay + by) / 2 - 40,
        bx,
        by
      );
      ctx.stroke();
    }
  }
  ctx.setLineDash([]);

  // 5. Render Landmasses via pixel-accurate field sampling (step 2px for crisp speed)
  const imgData = ctx.getImageData(0, 0, width, height);
  const bImgData = bCtx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const bData = bImgData.data;

  const regionTintMap = new Map<string, [number, number, number]>();
  for (const r of WORLD_REGIONS) {
    const hex = r.landTint.replace('#', '');
    regionTintMap.set(r.id, [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ]);
  }

  for (let py = 0; py < height; py++) {
    const lat = 90 - (py / height) * 180;
    for (let px = 0; px < width; px++) {
      const lng = (px / width) * 360 - 180;

      let bestVal = -999;
      let bestRegionId: string | null = null;

      for (let i = 0; i < LAND_BLOBS.length; i++) {
        const val = evaluateBlobField(lat, lng, LAND_BLOBS[i]);
        if (val > bestVal) {
          bestVal = val;
          bestRegionId = LAND_BLOBS[i].regionId;
        }
      }

      const idx = (py * width + px) * 4;

      // Coastal halo / bathymetry ripple
      if (bestVal > -0.05 && bestVal <= 0.04) {
        data[idx] = Math.max(0, data[idx] - 18);
        data[idx + 1] = Math.max(0, data[idx + 1] - 16);
        data[idx + 2] = Math.max(0, data[idx + 2] - 12);
      }

      // Crisp Sumi-e Ink Coastline
      if (bestVal > 0.04 && bestVal <= 0.075) {
        data[idx] = 44;
        data[idx + 1] = 39;
        data[idx + 2] = 35;
        bData[idx] = 110;
        bData[idx + 1] = 110;
        bData[idx + 2] = 110;
      } else if (bestVal > 0.075 && bestRegionId) {
        const tint = regionTintMap.get(bestRegionId) ?? [210, 200, 180];
        // Topographic elevation contour bands
        const isContour =
          (bestVal > 0.22 && bestVal < 0.24) ||
          (bestVal > 0.42 && bestVal < 0.44) ||
          (bestVal > 0.62 && bestVal < 0.64);

        if (isContour) {
          data[idx] = Math.max(0, tint[0] - 48);
          data[idx + 1] = Math.max(0, tint[1] - 45);
          data[idx + 2] = Math.max(0, tint[2] - 40);
        } else {
          const elevShade = Math.min(20, bestVal * 26);
          data[idx] = Math.min(255, tint[0] + elevShade);
          data[idx + 1] = Math.min(255, tint[1] + elevShade);
          data[idx + 2] = Math.min(255, tint[2] + elevShade * 0.8);
        }

        const bumpVal = Math.min(255, Math.floor(125 + bestVal * 150));
        bData[idx] = bumpVal;
        bData[idx + 1] = bumpVal;
        bData[idx + 2] = bumpVal;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  bCtx.putImageData(bImgData, 0, 0);

  // 6. Hand-drawn Japanese Mountain Marks & Region Labels on Canvas
  ctx.textAlign = 'center';
  for (const region of WORLD_REGIONS) {
    const cx = ((region.center.lng + 180) / 360) * width;
    const cy = ((90 - region.center.lat) / 180) * height;

    // Subtle mountain ridge ink strokes near region center
    ctx.strokeStyle = 'rgba(44, 39, 35, 0.38)';
    ctx.lineWidth = 1.6;
    for (let m = -1; m <= 1; m++) {
      const mx = cx + m * 22;
      const my = cy - 18 + Math.abs(m) * 6;
      ctx.beginPath();
      ctx.moveTo(mx - 10, my + 8);
      ctx.lineTo(mx, my);
      ctx.lineTo(mx + 10, my + 8);
      ctx.stroke();
    }

    // Region Kanji Stamp Label
    ctx.font = '600 20px "Noto Serif JP", serif';
    ctx.fillStyle = 'rgba(38, 32, 28, 0.72)';
    ctx.fillText(region.japaneseName, cx, cy + 16);

    ctx.font = '500 11px "Zen Kaku Gothic New", sans-serif';
    ctx.fillStyle = 'rgba(65, 55, 45, 0.65)';
    ctx.fillText(region.romaji.toUpperCase(), cx, cy + 32);

    // Landmarks tiny torii / dot markers
    for (const lm of region.landmarks) {
      const lx = ((lm.lng + 180) / 360) * width;
      const ly = ((90 - lm.lat) / 180) * height;
      ctx.fillStyle = 'rgba(180, 65, 45, 0.75)';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '400 11px "Noto Serif JP", serif';
      ctx.fillStyle = 'rgba(42, 36, 30, 0.65)';
      ctx.fillText(lm.japanese, lx, ly - 8);
    }
  }

  return { colorCanvas, bumpCanvas };
}

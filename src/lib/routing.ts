import type { Coordinates, HospitalRoute } from "@/types";
import { hospitals } from "./hospitals";
let geocodeQueue: Promise<void> = Promise.resolve();
let lastGeocode = 0;
const geocodes = new Map<string, Coordinates>();
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}
export async function geocodeMunicipality(city: string): Promise<Coordinates> {
  const cached = geocodes.get(city);
  if (cached) return cached;
  let release: () => void = () => {};
  const previous = geocodeQueue;
  geocodeQueue = new Promise<void>((resolve) => {
    release = resolve;
  });
  await previous;
  try {
    const secondCache = geocodes.get(city);
    if (secondCache) return secondCache;
    await new Promise((resolve) =>
      setTimeout(resolve, Math.max(0, 1100 - (Date.now() - lastGeocode))),
    );
    lastGeocode = Date.now();
    const params = new URLSearchParams({
      city,
      state: "Ceará",
      country: "Brazil",
      countrycodes: "br",
      format: "json",
      limit: "10",
    });
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params}`,
      {
        headers: {
          "User-Agent":
            "AlertaPeconhentosSertaoCentral/1.0 (educational web app)",
        },
        signal: AbortSignal.timeout(10000),
        next: { revalidate: 86400 },
      },
    );
    if (!response.ok) throw new Error("Geocodificação indisponível");
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error("Município não localizado");
    // A geometria de municipality pode apontar para área rural longe da sede.
    const place: unknown = data.find(
      (item: unknown) =>
        isRecord(item) &&
        ["city", "town", "village"].includes(String(item.addresstype)),
    );
    if (!isRecord(place)) throw new Error("Sede municipal não localizada");
    const coords = {
      latitude: Number(place.lat),
      longitude: Number(place.lon),
    };
    if (!isCearaCoordinates(coords))
      throw new Error("Coordenadas fora da região");
    geocodes.set(city, coords);
    return coords;
  } finally {
    release();
  }
}
export function isCearaCoordinates(coords: Coordinates): boolean {
  return (
    Number.isFinite(coords.latitude) &&
    Number.isFinite(coords.longitude) &&
    coords.latitude >= -8 &&
    coords.latitude <= -2 &&
    coords.longitude >= -42 &&
    coords.longitude <= -37
  );
}
export async function calculateRoutes(
  origin: Coordinates,
): Promise<HospitalRoute[]> {
  const located = hospitals.filter(
    (hospital): hospital is typeof hospital & { coordinates: Coordinates } =>
      !!hospital.coordinates,
  );
  const points = [origin, ...located.map((h) => h.coordinates)]
    .map((c) => `${c.longitude},${c.latitude}`)
    .join(";");
  const destinations = located.map((_, i) => i + 1).join(";");
  const response = await fetch(
    `https://router.project-osrm.org/table/v1/driving/${points}?sources=0&destinations=${destinations}&annotations=duration,distance`,
    { cache: "no-store", signal: AbortSignal.timeout(12000) },
  );
  if (!response.ok) throw new Error("Rotas indisponíveis");
  const data: unknown = await response.json();
  if (
    !isRecord(data) ||
    data.code !== "Ok" ||
    !Array.isArray(data.distances) ||
    !Array.isArray(data.durations)
  )
    throw new Error("Rotas indisponíveis");
  const distances: unknown = data.distances[0];
  const durations: unknown = data.durations[0];
  if (!Array.isArray(distances) || !Array.isArray(durations))
    throw new Error("Rotas inválidas");
  const routes: HospitalRoute[] = [];
  located.forEach((h, i) => {
    const distance: unknown = distances[i];
    const duration: unknown = durations[i];
    if (
      typeof distance === "number" &&
      Number.isFinite(distance) &&
      distance >= 0 &&
      typeof duration === "number" &&
      Number.isFinite(duration) &&
      duration >= 0
    )
      routes.push({
        hospitalId: h.id,
        distanceKm: Math.round(distance / 100) / 10,
        durationMinutes: Math.max(1, Math.round(duration / 60)),
      });
  });
  if (!routes.length) throw new Error("Nenhuma rota disponível");
  return routes.sort((a, b) => a.distanceKm - b.distanceKm);
}

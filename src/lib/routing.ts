import type { Coordinates, HospitalRoute } from "@/types";
import { hospitals } from "./hospitals";
import { municipalityCoordinates } from "./municipality-coordinates";
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}
export async function geocodeMunicipality(city: string): Promise<Coordinates> {
  const coords = (municipalityCoordinates as Record<string, Coordinates>)[city];
  if (!coords) throw new Error("Sede municipal não localizada");
  return coords;
}
export function straightLineKm(a: Coordinates, b: Coordinates): number {
  const rad = (deg: number): number => (deg * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
// Sem o serviço de rotas, estima pela linha reta com fator de 1,3 para as
// curvas das estradas e 60 km/h de média. É só uma referência.
export function estimateRoutes(
  origin: Coordinates,
  located: { id: string; coordinates: Coordinates }[],
): HospitalRoute[] {
  return located
    .map((h) => {
      const km = straightLineKm(origin, h.coordinates) * 1.3;
      return {
        hospitalId: h.id,
        distanceKm: Math.round(km * 10) / 10,
        durationMinutes: Math.max(1, Math.round((km / 60) * 60)),
        estimated: true,
      };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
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
  try {
    return await osrmRoutes(origin, located);
  } catch {
    return estimateRoutes(
      origin,
      located.map((h) => ({ id: h.id, coordinates: h.coordinates })),
    );
  }
}
async function osrmRoutes(
  origin: Coordinates,
  located: { id: string; coordinates: Coordinates }[],
): Promise<HospitalRoute[]> {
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

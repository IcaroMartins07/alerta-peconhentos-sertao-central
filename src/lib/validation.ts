import type { RouteResponse } from "@/types";
export function isRouteResponse(value: unknown): value is RouteResponse {
  if (
    !value ||
    typeof value !== "object" ||
    !("originLabel" in value) ||
    typeof value.originLabel !== "string" ||
    !("routes" in value) ||
    !Array.isArray(value.routes) ||
    value.routes.length === 0
  )
    return false;
  return value.routes.every((route: unknown) => {
    if (!route || typeof route !== "object") return false;
    return (
      "hospitalId" in route &&
      typeof route.hospitalId === "string" &&
      "distanceKm" in route &&
      typeof route.distanceKm === "number" &&
      Number.isFinite(route.distanceKm) &&
      route.distanceKm >= 0 &&
      "durationMinutes" in route &&
      typeof route.durationMinutes === "number" &&
      Number.isFinite(route.durationMinutes) &&
      route.durationMinutes > 0
    );
  });
}

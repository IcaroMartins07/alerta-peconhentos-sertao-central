import { NextResponse } from "next/server";
import { municipalities } from "@/lib/municipalities";
import {
  calculateRoutes,
  geocodeMunicipality,
  isCearaCoordinates,
} from "@/lib/routing";
import type { Coordinates } from "@/types";
export async function POST(request: Request): Promise<NextResponse> {
  const headers = { "Cache-Control": "no-store" };
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "JSON inválido" },
      { status: 400, headers },
    );
  }
  try {
    if (!body || typeof body !== "object")
      return NextResponse.json(
        { error: "Entrada inválida" },
        { status: 400, headers },
      );
    let origin: Coordinates;
    let originLabel: string;
    if (
      "municipality" in body &&
      typeof body.municipality === "string" &&
      municipalities.some((m) => m === body.municipality)
    ) {
      origin = await geocodeMunicipality(body.municipality);
      originLabel = `Sede de ${body.municipality} (aproximada)`;
    } else if (
      "coordinates" in body &&
      body.coordinates &&
      typeof body.coordinates === "object" &&
      "latitude" in body.coordinates &&
      "longitude" in body.coordinates &&
      typeof body.coordinates.latitude === "number" &&
      typeof body.coordinates.longitude === "number"
    ) {
      origin = {
        latitude: body.coordinates.latitude,
        longitude: body.coordinates.longitude,
      };
      if (!isCearaCoordinates(origin))
        return NextResponse.json(
          { error: "Escolha um município do Ceará" },
          { status: 400, headers },
        );
      originLabel = "Sua localização";
    } else
      return NextResponse.json(
        { error: "Município ou localização inválida" },
        { status: 400, headers },
      );
    return NextResponse.json(
      { routes: await calculateRoutes(origin), originLabel },
      { headers },
    );
  } catch {
    return NextResponse.json(
      {
        error: "Não foi possível calcular as rotas. Ligue 192 para orientação.",
      },
      { status: 503, headers },
    );
  }
}

"use client";
import { useState, useRef, useEffect } from "react";
import type { Coordinates, HospitalRoute, HospitalSearchState } from "@/types";
import { hospitals } from "@/lib/hospitals";
import { isRouteResponse } from "@/lib/validation";
export function useHospitalSearch(): HospitalSearchState {
  const [municipality, setMunicipality] = useState("Canindé");
  const [coordinates, setCoordinates] = useState<Coordinates>();
  const [routes, setRoutes] = useState<HospitalRoute[]>([]);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [originLabel, setOriginLabel] = useState("");
  const controller = useRef<AbortController | null>(null);
  const generation = useRef(0);
  useEffect(
    () => () => {
      controller.current?.abort();
      generation.current += 1;
    },
    [],
  );
  function selectMunicipality(value: string): void {
    controller.current?.abort();
    generation.current += 1;
    setMunicipality(value);
    setCoordinates(undefined);
    setRoutes([]);
    setStatus("idle");
    setMessage("");
    setOriginLabel("");
  }
  async function search(origin?: Coordinates): Promise<void> {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    const requestId = ++generation.current;
    setStatus("loading");
    setMessage("");
    setRoutes([]);
    if (origin) setCoordinates(origin);
    try {
      const response = await fetch("/api/rotas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          origin ? { coordinates: origin } : { municipality },
        ),
        signal: current.signal,
      });
      const data: unknown = await response.json();
      if (!response.ok)
        throw new Error(
          "Não foi possível calcular a rota agora. Veja os contatos abaixo e ligue 192 para orientação.",
        );
      if (!isRouteResponse(data))
        throw new Error("Resposta de rota indisponível. Ligue 192.");
      if (requestId !== generation.current) return;
      setRoutes(data.routes);
      setOriginLabel(data.originLabel);
      setStatus("success");
    } catch (error: unknown) {
      if (current.signal.aborted || requestId !== generation.current) return;
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Sem conexão para calcular rotas. Ligue 192.",
      );
    }
  }
  function locate(): void {
    if (!navigator.geolocation) {
      setStatus("error");
      setMessage("Seu navegador não oferece localização. Escolha o município.");
      return;
    }
    const requestId = ++generation.current;
    controller.current?.abort();
    setStatus("loading");
    setRoutes([]);
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (requestId !== generation.current) return;
        void search({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        if (requestId === generation.current) {
          setStatus("error");
          setMessage(
            "Não conseguimos acessar sua localização. Escolha o município e busque novamente.",
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }
  const orderedHospitals = routes.length
    ? [...hospitals].sort((a, b) => {
        const first =
          routes.find((r) => r.hospitalId === a.id)?.distanceKm ?? Infinity;
        const second =
          routes.find((r) => r.hospitalId === b.id)?.distanceKm ?? Infinity;
        return first - second;
      })
    : [...hospitals].sort(
        (a, b) =>
          Number(b.city === municipality) - Number(a.city === municipality),
      );
  return {
    municipality,
    selectMunicipality,
    coordinates,
    routes,
    status,
    message,
    originLabel,
    search,
    locate,
    orderedHospitals,
  };
}

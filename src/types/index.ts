export type AnimalGroup = "cobra" | "escorpiao" | "aranha";
export interface Coordinates {
  latitude: number;
  longitude: number;
}
export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string | null;
  cnes: string;
  cnesUnitId: string;
  contactSource?: string;
  antivenoms: string[];
  coordinates?: Coordinates;
}
export interface HospitalRoute {
  hospitalId: string;
  distanceKm: number;
  durationMinutes: number;
  estimated?: boolean;
}
export interface RouteResponse {
  routes: HospitalRoute[];
  originLabel: string;
}
export interface HospitalSearchState {
  municipality: string;
  selectMunicipality: (value: string) => void;
  coordinates: Coordinates | undefined;
  routes: HospitalRoute[];
  status: "idle" | "loading" | "success" | "error";
  message: string;
  originLabel: string;
  search: (origin?: Coordinates) => Promise<void>;
  locate: () => void;
  orderedHospitals: Hospital[];
}
export interface AnimalInfo {
  id: AnimalGroup;
  title: string;
  scientific: string;
  description: string;
  clues: string[];
  care: string;
  source: string;
}

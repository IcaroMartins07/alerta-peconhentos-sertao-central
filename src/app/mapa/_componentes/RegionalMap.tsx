"use client";
import { useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Button,
} from "@mui/material";
import { MapPin } from "lucide-react";
import { hospitals } from "@/lib/hospitals";
import { HospitalFinder } from "@/components/HospitalFinder";
import { HospitalCard } from "@/components/HospitalFinder/HospitalCard";
import { mapStyles as s } from "../style";
export function RegionalMap(): React.JSX.Element {
  const located = hospitals.filter((h) => h.coordinates);
  const [id, setId] = useState("caninde");
  const [loadMap, setLoadMap] = useState(false);
  const hospital = located.find((h) => h.id === id) ?? located[0];
  const c = hospital.coordinates;
  const mapUrl = c
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${c.longitude - 0.022},${c.latitude - 0.015},${c.longitude + 0.022},${c.latitude + 0.015}&layer=mapnik&marker=${c.latitude},${c.longitude}`
    : "";
  return (
    <Box sx={s.grid}>
      <HospitalFinder />
      <Box>
        <Box sx={s.map}>
          <Box sx={s.heading}>
            <Typography variant="h3" sx={{ mb: 2 }}>
              Localize a unidade
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel id="map-hospital-label">Unidade no mapa</InputLabel>
              <Select
                sx={{
                  "& .MuiSelect-select": {
                    whiteSpace: "normal",
                    fontSize: "0.85rem",
                  },
                }}
                labelId="map-hospital-label"
                value={id}
                label="Unidade no mapa"
                onChange={(e) => {
                  setId(e.target.value);
                }}
              >
                {located.map((h) => (
                  <MenuItem
                    key={h.id}
                    value={h.id}
                    sx={{ whiteSpace: "normal" }}
                  >
                    {h.city} · {h.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          {loadMap ? (
            <iframe
              key={id}
              title={`Mapa de ${hospital.name}`}
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ) : (
            <Box
              sx={{
                minHeight: 330,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                p: 4,
                textAlign: "center",
                gap: 2,
                bgcolor: "#fafcf9",
              }}
            >
              <MapPin size={44} color="#157347" />
              <Typography
                sx={{
                  fontWeight: 850,
                }}
              >
                Mapa de {hospital.city}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                O mapa precisa de internet. Carregue quando quiser consultar a
                localização.
              </Typography>
              <Button variant="contained" onClick={() => setLoadMap(true)}>
                Carregar mapa
              </Button>
            </Box>
          )}
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ my: 1, fontSize: "0.75rem" }}
        >
          © OpenStreetMap contributors · Posições: CNES / DATASUS, consultadas
          em 14/10/2026.
        </Typography>
        <HospitalCard hospital={hospital} detailed />
        <Alert severity="info">
          O mapa inclui unidades com posição confirmada. Os demais contatos e
          endereços estão na página Unidades de saúde. Em uma emergência,
          confirme o destino pelo 192.
        </Alert>
      </Box>
    </Box>
  );
}

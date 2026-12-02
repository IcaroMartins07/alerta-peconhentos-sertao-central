"use client";
import NextLink from "next/link";
import {
  Box,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Skeleton,
} from "@mui/material";
import {
  MapPin,
  LocateFixed,
  Navigation,
  Map,
  CircleAlert,
} from "lucide-react";
import { useHospitalSearch } from "@/hooks/useHospitalSearch";
import { municipalities } from "@/lib/municipalities";
import { HospitalCard } from "./HospitalCard";
import { finderStyles as s } from "./style";
export function HospitalFinder({
  full = false,
}: {
  full?: boolean;
}): React.JSX.Element {
  const state = useHospitalSearch();
  const shown = full
    ? state.orderedHospitals
    : state.orderedHospitals.slice(0, 1);
  return (
    <Box component="section" aria-labelledby="finder-title" sx={s.panel}>
      <Box sx={s.title}>
        <MapPin size={34} />
        <Box>
          <Typography id="finder-title" component="h2">
            Encontre atendimento
          </Typography>
          <Typography>Escolha seu município ou use sua localização.</Typography>
        </Box>
      </Box>
      <Box sx={s.controls}>
        <FormControl fullWidth size="small">
          <InputLabel id="municipio-label">Seu município</InputLabel>
          <Select
            labelId="municipio-label"
            label="Seu município"
            value={state.municipality}
            onChange={(event) => state.selectMunicipality(event.target.value)}
          >
            {municipalities.map((city) => (
              <MenuItem value={city} key={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          startIcon={<LocateFixed size={17} />}
          onClick={state.locate}
          disabled={state.status === "loading"}
          sx={{
            alignSelf: "flex-start",
            p: 0,
            minHeight: 32,
            fontSize: "0.8rem",
          }}
        >
          Usar minha localização
        </Button>
      </Box>
      {full && (
        <Button
          variant="contained"
          startIcon={<Navigation size={17} />}
          onClick={() => void state.search(state.coordinates)}
          disabled={state.status === "loading"}
          sx={{ mb: 3 }}
        >
          Calcular distâncias
        </Button>
      )}
      <Typography
        component="h3"
        variant="body2"
        sx={{
          ...{ mb: 1.5 },
          fontWeight: 850,
        }}
      >
        {state.status === "success"
          ? "Unidades com rota calculada"
          : state.orderedHospitals.some(
                (hospital) => hospital.city === state.municipality,
              )
            ? `Referências para ${state.municipality}`
            : "Referências da região"}
      </Typography>
      <Box aria-live="polite" aria-busy={state.status === "loading"}>
        {state.status === "loading" ? (
          <>
            <Skeleton variant="rounded" height={135} />
            <Typography variant="body2" sx={{ mt: 1 }}>
              Calculando distância e tempo…
            </Typography>
          </>
        ) : (
          <Box
            sx={{
              display: full ? "grid" : "block",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            {shown.map((h) => (
              <HospitalCard
                key={h.id}
                hospital={h}
                detailed={full}
                route={state.routes.find((r) => r.hospitalId === h.id)}
                origin={state.coordinates ?? state.municipality}
              />
            ))}
          </Box>
        )}
        {state.message && (
          <Alert severity="warning" sx={{ my: 1.5 }}>
            {state.message}
          </Alert>
        )}
        {state.status === "success" && (
          <Typography
            variant="body2"
            sx={{ fontSize: "0.76rem", color: "text.secondary", mb: 1.5 }}
          >
            Saída: {state.originLabel}. Estimativas de carro, sem trânsito em
            tempo real. A lista compara apenas unidades com posição confirmada.
          </Typography>
        )}
      </Box>
      {!full && (
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }}>
          <Button
            variant="contained"
            startIcon={<Navigation size={17} />}
            onClick={() => void state.search(state.coordinates)}
            disabled={state.status === "loading"}
            sx={{ flex: 1 }}
          >
            Calcular distâncias
          </Button>
          {!full && (
            <Button
              component={NextLink}
              href="/mapa"
              variant="outlined"
              startIcon={<Map size={17} />}
              sx={{ bgcolor: "#fff", px: 1.5 }}
            >
              Mapa
            </Button>
          )}
        </Box>
      )}
      {!full && (
        <Button
          component={NextLink}
          href="/unidades-de-saude"
          fullWidth
          sx={{ fontSize: "0.8rem", minHeight: 32, mt: 1 }}
        >
          Ver todas as unidades de referência →
        </Button>
      )}
      <Typography
        variant="body2"
        sx={{ mt: 1.5, fontSize: "0.76rem", color: "text.secondary" }}
      >
        O estoque de soro pode mudar. Ligue 192 para confirmar o destino e
        organizar o atendimento.
      </Typography>
      <Box sx={s.warning}>
        <CircleAlert size={24} />
        <Box>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 850,
            }}
          >
            Não tente capturar o animal.
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: "0.78rem" }}
          >
            Se possível, fotografe de longe, sem atrasar o socorro.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

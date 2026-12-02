"use client";
import { Box, Typography, Button, Chip, Link } from "@mui/material";
import {
  Hospital as HospitalIcon,
  Phone,
  Navigation,
  Route,
  Clock,
} from "lucide-react";
import type { Hospital, HospitalRoute, Coordinates } from "@/types";
import { directionsUrl, phoneUrl } from "@/lib/hospitals";
import { sources } from "@/lib/sources";
import { finderStyles as s } from "./style";
export function HospitalCard({
  hospital,
  route,
  origin,
  detailed = false,
}: {
  hospital: Hospital;
  route?: HospitalRoute;
  origin?: Coordinates | string;
  detailed?: boolean;
}): React.JSX.Element {
  return (
    <Box component="article" sx={s.card}>
      <Box sx={s.cardTop}>
        <Box className="hospital-icon">
          <HospitalIcon size={22} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            component="h3"
            sx={{
              fontSize: "0.93rem",
              fontWeight: 850,
              lineHeight: 1.4,
            }}
          >
            {hospital.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: "0.78rem", mt: 0.6 }}
          >
            {hospital.city} · CE
          </Typography>
          {detailed && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {hospital.address}
            </Typography>
          )}
          <Link
            href={hospital.phone ? phoneUrl(hospital.phone) : "tel:192"}
            sx={{
              display: "inline-flex",
              gap: 0.6,
              alignItems: "center",
              mt: 0.6,
              fontSize: "0.8rem",
              fontWeight: 750,
            }}
          >
            <Phone size={13} />
            {hospital.phone ?? "Contato não confirmado · SAMU 192"}
          </Link>
        </Box>
      </Box>
      {route && (
        <Box sx={s.route}>
          <span>
            <Route size={16} />
            {route.estimated ? "≈ " : ""}{route.distanceKm.toLocaleString("pt-BR")} km
          </span>
          <span>
            <Clock size={16} />~{route.durationMinutes} min de carro
          </span>
        </Box>
      )}
      {detailed && (
        <>
          <Typography
            variant="body2"
            sx={{
              ...{ mt: 2, mb: 1 },
              fontWeight: 800,
            }}
          >
            Soros registrados no cadastro oficial
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7 }}>
            {hospital.antivenoms.map((soro) => (
              <Chip
                key={soro}
                label={soro}
                size="small"
                sx={{ bgcolor: "#eef5ef", fontSize: "0.75rem" }}
              />
            ))}
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            Confirme o atendimento e o tipo de soro com o SAMU ou a unidade.
          </Typography>
          {!hospital.coordinates && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Localização exata ainda não confirmada no mapa. Consulte o trajeto
              pelo endereço.
            </Typography>
          )}
          <Link
            href={sources.hospitals}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ fontSize: "0.76rem", display: "inline-block", mt: 1 }}
          >
            Fonte: Ministério da Saúde · CNES {hospital.cnes}
          </Link>
          <Link
            href={`https://cnes2.datasus.gov.br/Mod_Conjunto.asp?VCo_Unidade=${hospital.cnesUnitId}`}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ fontSize: "0.76rem", display: "block", mt: 0.5 }}
          >
            Localização: CNES / DATASUS ↗
          </Link>
          {hospital.contactSource && (
            <Typography
              variant="body2"
              sx={{ fontSize: "0.75rem", color: "text.secondary", mt: 0.5 }}
            >
              Contato e endereço atualizados conforme o CNES.
            </Typography>
          )}
        </>
      )}
      <Button
        size="small"
        fullWidth={detailed}
        variant={detailed ? "outlined" : "text"}
        href={directionsUrl(hospital, origin)}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<Navigation size={15} />}
        sx={{
          mt: 1.2,
          minHeight: 36,
          fontSize: "0.8rem",
          px: detailed ? 2 : 0,
        }}
      >
        Ver trajeto
      </Button>
    </Box>
  );
}

import { Box, Button, Chip, Link, Typography } from "@mui/material";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { CatalogAnimal } from "@/types/catalog";
import { catalogPhotos } from "@/lib/catalog-photos";
import { catalogGroups } from "@/lib/animal-catalog";
import { AnimalIllustration } from "./AnimalIllustration";
import { catalogStyles as s } from "../style";
export function CatalogCard({
  animal,
  onOpen,
}: {
  animal: CatalogAnimal;
  onOpen: () => void;
}): React.JSX.Element {
  const photo = catalogPhotos[animal.id];
  return (
    <Box component="article" sx={s.card}>
      <Box sx={s.image}>
        {photo ? (
          <Box
            component="img"
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            width={640}
            height={400}
            sx={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : (
          <AnimalIllustration group={animal.group} />
        )}
        <Typography variant="caption" sx={s.groupLabel}>
          {catalogGroups.find((group) => group.id === animal.group)?.label}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "#fffffff0",
            borderRadius: 3,
            px: 1,
            py: 0.25,
            fontSize: ".6rem",
            color: "text.secondary",
          }}
        >
          {photo
            ? photo.caption.includes("exemplo")
              ? "Exemplo do grupo"
              : "Foto de referência"
            : "Ilustração do grupo"}
        </Typography>
      </Box>
      <Box sx={s.cardBody}>
        {photo?.caption.includes("exemplo") && (
          <Typography sx={s.photoNote}>{photo.caption}</Typography>
        )}
        <Typography
          component="h2"
          sx={{ fontSize: "1.12rem", fontWeight: 850, lineHeight: 1.3 }}
        >
          {animal.name}
        </Typography>
        <Typography
          sx={{
            fontSize: ".8rem",
            fontStyle: "italic",
            color: "text.secondary",
            mt: 0.5,
          }}
        >
          {animal.scientific}
        </Typography>
        <Chip
          size="small"
          label={animal.medicalImportance ? "Importância médica" : "Peçonhento"}
          sx={{
            alignSelf: "flex-start",
            mt: 1.5,
            bgcolor: animal.medicalImportance ? "#fff0ee" : "#fff5df",
            color: animal.medicalImportance ? "#a83428" : "#80601b",
            fontSize: ".7rem",
            fontWeight: 800,
          }}
        />
        <Typography
          sx={{ fontSize: ".85rem", color: "text.secondary", mt: 1.5, flex: 1 }}
        >
          {animal.description}
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 0.75,
            alignItems: "center",
            mt: 2,
            color: "text.secondary",
          }}
        >
          <MapPin size={14} />
          <Typography variant="caption">
            {animal.scope === "regional"
              ? "Referência regional"
              : "Referência no Ceará"}
          </Typography>
        </Box>
        <Button
          onClick={onOpen}
          aria-label={`Ver ficha de ${animal.name}`}
          endIcon={<ArrowUpRight size={16} />}
          sx={{ justifyContent: "space-between", px: 0, mt: 1, minHeight: 44 }}
        >
          Conhecer e prevenir
        </Button>
        {photo && (
          <Typography
            variant="caption"
            sx={{ fontSize: ".6rem", color: "text.secondary" }}
          >
            Foto: {photo.author} ·{" "}
            <Link href={photo.source} target="_blank" rel="noopener noreferrer">
              Origem
            </Link>{" "}
            ·{" "}
            <Link
              href={photo.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {photo.license}
            </Link>
          </Typography>
        )}
      </Box>
    </Box>
  );
}

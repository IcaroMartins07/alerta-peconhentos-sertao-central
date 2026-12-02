import NextLink from "next/link";
import {
  Alert,
  Box,
  Button,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { X } from "lucide-react";
import type { CatalogAnimal } from "@/types/catalog";
import { catalogPhotos } from "@/lib/catalog-photos";
import { AnimalIllustration } from "./AnimalIllustration";
import { catalogStyles as s } from "../style";
export function CatalogDetail({
  animal,
  onClose,
}: {
  animal: CatalogAnimal;
  onClose: () => void;
}): React.JSX.Element {
  const photo = catalogPhotos[animal.id];
  return (
    <Box
      component="section"
      aria-labelledby="animal-detail-title"
      sx={s.detail}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          variant="caption"
          sx={{ color: "primary.main", fontWeight: 800, letterSpacing: 1 }}
        >
          FICHA EDUCATIVA
        </Typography>
        <IconButton aria-label="Fechar ficha" onClick={onClose}>
          <X size={20} />
        </IconButton>
      </Box>
      <Box sx={s.detailGrid}>
        <Box
          sx={{
            bgcolor: "#f1f3ee",
            borderRadius: 3,
            overflow: "hidden",
            maxHeight: 280,
          }}
        >
          {photo ? (
            <Box
              component="img"
              src={photo.src}
              alt={photo.caption}
              sx={{
                width: "100%",
                height: "100%",
                maxHeight: 280,
                objectFit: "contain",
              }}
            />
          ) : (
            <AnimalIllustration group={animal.group} />
          )}
        </Box>
        <Stack spacing={2}>
          <Box>
            <Typography id="animal-detail-title" component="h2" variant="h3">
              {animal.name}
            </Typography>
            <Typography
              sx={{ fontStyle: "italic", color: "text.secondary", mt: 0.5 }}
            >
              {animal.scientific}
            </Typography>
          </Box>
          {photo?.caption.includes("exemplo") && (
            <Typography sx={s.photoNote}>{photo.caption}</Typography>
          )}
          <Typography>{animal.description}</Typography>
          <Box>
            <Typography sx={{ fontWeight: 800 }}>Onde há referência</Typography>
            <Typography color="text.secondary">{animal.occurrence}</Typography>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800 }}>Como prevenir</Typography>
            <Typography color="text.secondary">{animal.prevention}</Typography>
          </Box>
        </Stack>
      </Box>
      <Alert severity="warning" sx={{ my: 2 }}>
        Após picada, ferroada ou contato com estruturas urticantes, procure
        atendimento. A ficha não confirma a identificação de um animal
        encontrado nem a gravidade de um acidente.
      </Alert>
      <Stack spacing={1}>
        <Typography sx={{ fontWeight: 800 }}>Fontes da ficha</Typography>
        {animal.sources.map((source) => (
          <Link
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ fontSize: ".85rem", overflowWrap: "anywhere" }}
          >
            {source.title} ↗
          </Link>
        ))}
        {photo && (
          <Typography variant="caption">
            {photo.caption}. Foto: {photo.author}.{" "}
            <Link href={photo.source} target="_blank" rel="noopener noreferrer">
              Arquivo original
            </Link>{" "}
            ·{" "}
            <Link
              href={photo.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {photo.license}
            </Link>
            . Imagem reduzida para carregamento; recortes de figuras estão
            indicados na legenda. A foto não confirma a
            identidade do animal encontrado.
          </Typography>
        )}
      </Stack>
      <Button
        component={NextLink}
        href="/primeiros-socorros"
        variant="contained"
        sx={{ mt: 3 }}
      >
        Houve acidente? Veja o que fazer
      </Button>
    </Box>
  );
}

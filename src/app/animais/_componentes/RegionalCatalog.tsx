"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Camera, Search, X } from "lucide-react";
import NextLink from "next/link";
import type { CatalogAnimal, CatalogGroup } from "@/types/catalog";
import {
  animalCatalog,
  catalogGroups,
  filterCatalog,
  CATALOG_REVIEW_DATE,
} from "@/lib/animal-catalog";
import { CatalogCard } from "./CatalogCard";
import { CatalogDetail } from "./CatalogDetail";
import { catalogStyles as s } from "../style";
export function RegionalCatalog(): React.JSX.Element {
  const params = useSearchParams();
  const initial =
    catalogGroups.find((item) => item.id === params.get("tipo"))?.id || "all";
  const [group, setGroup] = useState<CatalogGroup | "all">(initial);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<"all" | "regional">("all");
  const [selected, setSelected] = useState<CatalogAnimal>();
  const detail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selected) {
      detail.current?.scrollIntoView({ block: "start", behavior: "smooth" });
      detail.current?.focus({ preventScroll: true });
    }
  }, [selected]);
  const results = filterCatalog(group, query, scope);
  return (
    <>
      <Box sx={s.filters}>
        <TextField
          fullWidth
          label="Buscar pelo nome do animal"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(undefined);
          }}
          placeholder="Ex.: cascavel, Tityus, aranha…"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={19} />
                </InputAdornment>
              ),
              endAdornment: query ? (
                <InputAdornment position="end">
                  <Button
                    aria-label="Limpar busca"
                    onClick={() => setQuery("")}
                    sx={{ minWidth: 36 }}
                  >
                    <X size={16} />
                  </Button>
                </InputAdornment>
              ) : null,
            },
          }}
        />
        <Box
          component="nav"
          aria-label="Filtrar grupo de animal"
          sx={s.categories}
        >
          {[{ id: "all", label: "Todos" }, ...catalogGroups].map((item) => (
            <Button
              key={item.id}
              aria-pressed={group === item.id}
              onClick={() => {
                setGroup(item.id as CatalogGroup | "all");
                setSelected(undefined);
              }}
              variant={group === item.id ? "contained" : "outlined"}
              sx={{
                borderRadius: 8,
                flexShrink: 0,
                minHeight: 42,
                px: 2,
                fontSize: ".8rem",
                borderColor: group === item.id ? "primary.main" : "#dce4df",
                color: group === item.id ? "#fff" : "text.secondary",
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
        <Stack
          direction="row"
          useFlexGap
          sx={{
            flexWrap: "wrap",
            gap: 1,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            {results.length} de {animalCatalog.length} fichas · espécies e
            grupos
          </Typography>
          <Button
            size="small"
            aria-pressed={scope === "regional"}
            onClick={() => {
              setScope((value) => (value === "all" ? "regional" : "all"));
              setSelected(undefined);
            }}
            sx={{
              textDecoration: scope === "regional" ? "underline" : "none",
              fontSize: ".75rem",
            }}
          >
            {scope === "regional"
              ? "✓ Só referências regionais"
              : "Ver só referências regionais"}
          </Button>
        </Stack>
      </Box>
      {selected && (
        <Box
          ref={detail}
          tabIndex={-1}
          sx={{
            scrollMarginTop: { xs: "96px", md: "76px" },
            mb: 3,
            outline: "none",
          }}
        >
          <CatalogDetail
            animal={selected}
            onClose={() => setSelected(undefined)}
          />
        </Box>
      )}
      <Box sx={s.grid}>
        {results.map((animal) => (
          <CatalogCard
            key={animal.id}
            animal={animal}
            onOpen={() => setSelected(animal)}
          />
        ))}
      </Box>
      {!results.length && (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography variant="h3" sx={{ fontSize: "1.3rem", mb: 1 }}>
            Nenhuma ficha encontrada
          </Typography>
          <Typography color="text.secondary">
            Tente outro nome ou remova os filtros. A ausência no catálogo não
            indica ausência de risco.
          </Typography>
          <Button
            sx={{ mt: 2 }}
            onClick={() => {
              setQuery("");
              setGroup("all");
              setScope("all");
            }}
          >
            Limpar filtros
          </Button>
        </Box>
      )}
      <Box sx={s.footnote}>
        <Typography sx={{ fontWeight: 800 }}>
          Conhecer ajuda a prevenir. Atendimento vem primeiro.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          O catálogo reúne referências para o Sertão Central e o Ceará. Não é
          uma lista completa de espécies dos 21 municípios, nem confirma
          frequência ou presença em cada local. Registros estaduais estão
          indicados. As fotos são referências educativas; exemplos de grupos
          estão sinalizados e não confirmam a espécie de um animal encontrado.
          Fontes consultadas em {CATALOG_REVIEW_DATE}.
        </Typography>
        <Button
          component={NextLink}
          href="/foto"
          startIcon={<Camera size={17} />}
          sx={{
            mt: 1,
            whiteSpace: "normal",
            textAlign: "left",
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          Já tem uma foto? Abrir análise educativa
        </Button>
      </Box>
    </>
  );
}

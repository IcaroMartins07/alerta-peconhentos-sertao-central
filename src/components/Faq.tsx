"use client";
import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Link,
} from "@mui/material";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/guidance";
import { sources } from "@/lib/sources";
export function Faq(): React.JSX.Element {
  return (
    <Box component="section" aria-labelledby="faq-title">
      <Typography variant="h2" id="faq-title" sx={{ mb: 1 }}>
        Dúvidas que não podem esperar
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Orientações simples para agir com segurança.
      </Typography>
      {faqs.map((faq, i) => (
        <Accordion
          key={faq.question}
          disableGutters
          elevation={0}
          sx={{
            borderBottom: "1px solid #e1e9e3",
            "&:before": { display: "none" },
          }}
        >
          <AccordionSummary
            expandIcon={<ChevronDown size={20} />}
            id={`faq-${i}-header`}
            aria-controls={`faq-${i}-content`}
            sx={{ px: 0, minHeight: 65 }}
          >
            <Typography
              sx={{
                fontWeight: 800,
              }}
            >
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails id={`faq-${i}-content`} sx={{ px: 0, pt: 0 }}>
            <Typography color="text.secondary">{faq.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Fontes:{" "}
        <Link href={sources.general} target="_blank" rel="noopener noreferrer">
          Ministério da Saúde
        </Link>{" "}
        e{" "}
        <Link href={sources.firstAid} target="_blank" rel="noopener noreferrer">
          Secretaria da Saúde do Paraná
        </Link>
        .
      </Typography>
    </Box>
  );
}

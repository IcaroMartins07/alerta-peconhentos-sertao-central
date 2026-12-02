import { Container, Typography } from "@mui/material";
import { ChatPanel } from "@/components/Assistant/ChatPanel";
import { chatAreaStyle } from "../style";
export function ChatArea(): React.JSX.Element {
  return (
    <Container
      component="main"
      id="conteudo"
      maxWidth={false}
      sx={chatAreaStyle}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: 18, md: 22 },
          fontWeight: 800,
          mb: 1.5,
          flexShrink: 0,
          "@media (max-height: 560px)": { display: "none" },
        }}
      >
        Dúvidas
      </Typography>
      <ChatPanel />
    </Container>
  );
}

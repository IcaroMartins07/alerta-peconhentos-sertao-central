import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/nunito-sans";
import { Providers } from "@/components/Providers";
import { EmergencyBar } from "@/components/AppShell/EmergencyBar";
import { Header } from "@/components/AppShell/Header";
import { Footer } from "@/components/AppShell/Footer";
import { OfflineRegistration } from "@/components/OfflineRegistration";
import { MobileNavigation } from "@/components/AppShell/MobileNavigation";
import { AssistantShell } from "@/components/Assistant/AssistantShell";
export const metadata: Metadata = {
  title: {
    default: "Alerta Peçonhentos Sertão Central",
    template: "%s | Alerta Peçonhentos",
  },
  description:
    "Saiba o que fazer após picadas de cobra, escorpião e aranha. Primeiros socorros e atendimento no Sertão Central do Ceará.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
  appleWebApp: {
    capable: true,
    title: "Alerta Peçonhentos",
    statusBarStyle: "default",
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#157347",
};
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <a href="#conteudo" className="skip-link">
            Ir para o conteúdo
          </a>
          <EmergencyBar />
          <Header />
          {children}
          <Footer />
          <MobileNavigation />
          <AssistantShell />
          <OfflineRegistration />
        </Providers>
      </body>
    </html>
  );
}

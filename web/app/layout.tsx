import Script from "next/script";
import { FONT_SIZE_BOOTSTRAP } from "@/lib/font-size";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { SiempreAssistant } from "@/components/siempre-assistant";
import { FumadocsNoPrefetchLink } from "@/components/no-prefetch-link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Centro de ayuda SIEMPRE.NET",
    template: "%s | SIEMPRE.NET",
  },
  description:
    "Guías y tutoriales de los productos de SIEMPRE.NET: SINAI, Chamilo, MORCE, RECALH y más.",
  icons: {
    icon: "/images/brand/siempre-net.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Script id="snet-font-size-bootstrap" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: FONT_SIZE_BOOTSTRAP }} />
        <RootProvider
          // Los enlaces de Fumadocs (menú lateral, pestañas, pie de página y
          // enlaces de las guías) nunca precargan páginas.
          components={{ Link: FumadocsNoPrefetchLink }}
          theme={{
            defaultTheme: "system",
            enableSystem: true,
          }}
          i18n={{
            locale: "es",
            translations: {
              displayName: "Español",
              search: "Buscar",
              searchNoResult: "No encontramos resultados",
              searchOpen: "Abrir búsqueda",
              searchClose: "Cerrar búsqueda",
              toc: "En esta guía",
              tocNoHeadings: "Esta guía no tiene secciones",
              tocInline: "Contenido de la guía",
              lastUpdate: "Última actualización",
              chooseLanguage: "Elegir idioma",
              nextPage: "Página siguiente",
              previousPage: "Página anterior",
              chooseTheme: "Apariencia",
              themeToggle: "Cambiar apariencia",
              themeLight: "Claro",
              themeDark: "Oscuro",
              themeSystem: "Sistema",
              codeBlockCopy: "Copiar texto",
              codeBlockCopied: "Texto copiado",
              accordionCopyAnchor: "Copiar enlace",
              headingCopyAnchor: "Copiar enlace de la sección",
              bannerClose: "Cerrar aviso",
              menuToggle: "Abrir o cerrar menú",
              sidebarOpen: "Abrir menú lateral",
              sidebarCollapse: "Contraer menú lateral",
              notFoundTitle: "Página no encontrada",
              notFoundDescription: "La página solicitada no existe o fue trasladada.",
              notFoundLink: "Volver al inicio",
            },
          }}
        >
          <SiempreAssistant>{children}</SiempreAssistant>
        </RootProvider>
      </body>
    </html>
  );
}



import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import GlobalStyles from "@/styles/GlobalStyles";
import AppTemplate from "@/components/templates/AppTemplate";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),
  title: {
    default: "SWStarter - Star Wars Search",
    template: "%s | SWStarter",
  },
  description:
    "Search for Star Wars characters and movies from the complete saga. Explore detailed information about your favorite characters, films, and the Star Wars universe.",
  keywords: [
    "Star Wars",
    "SWAPI",
    "characters",
    "movies",
    "films",
    "search",
    "saga",
  ],
  authors: [{ name: "SWStarter" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "SWStarter",
    title: "SWStarter - Star Wars Search",
    description:
      "Search for Star Wars characters and movies from the complete saga.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SWStarter - Star Wars Search",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SWStarter - Star Wars Search",
    description:
      "Search for Star Wars characters and movies from the complete saga.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <StyledComponentsRegistry>
          <GlobalStyles />
          <AppTemplate>{children}</AppTemplate>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

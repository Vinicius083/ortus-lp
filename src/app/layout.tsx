import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

/** Kind Sans (Gravitype): Thin, Light, Regular e Bold. Só ela, nada do Google. */
const kindSans = localFont({
  src: [
    { path: "../assets/fonts/KindSans-Thin.woff2", weight: "100", style: "normal" },
    { path: "../assets/fonts/KindSans-Light.woff2", weight: "300", style: "normal" },
    { path: "../assets/fonts/KindSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/KindSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-kind",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={kindSans.variable}>
      <body>{children}</body>
    </html>
  );
}

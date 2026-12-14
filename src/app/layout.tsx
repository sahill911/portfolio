import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./globals.css";
import { portfolio } from "@/data/portfolio";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = portfolio.siteUrl ?? (vercelHost ? `https://${vercelHost}` : undefined);
const title = `${portfolio.name} | ${portfolio.role}`;

export const metadata: Metadata = {
  title,
  description: portfolio.description,
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: portfolio.name,
    title,
    description: portfolio.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: portfolio.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

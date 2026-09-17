import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a14",
};

export const metadata: Metadata = {
  title: "Autitoy — Brinquedo Educacional Inclusivo | USF",
  description:
    "Protótipo sensorial interativo de baixo custo para crianças com TEA, desenvolvido por estudantes de Engenharia de Computação da USF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

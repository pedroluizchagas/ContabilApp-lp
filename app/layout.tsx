import type { Metadata } from "next";
import { Geist, Fragment_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ContabilApp — Holerites e recibos de férias automáticos para contabilidades",
  description:
    "Desmembre o PDF da folha automaticamente, entregue cada holerite ao funcionário no celular e colete a assinatura digital com validade jurídica. Rastreabilidade em tempo real e total conformidade com a LGPD.",
  keywords: [
    "holerite automático",
    "contabilidade",
    "recibo de férias",
    "assinatura digital",
    "LGPD",
    "folha de pagamento",
  ],
  openGraph: {
    title: "ContabilApp — Automação de holerites para contabilidades",
    description:
      "Do upload à assinatura: desmembre o PDF da folha, entregue no celular do funcionário e acompanhe leitura e assinatura em tempo real.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${fragmentMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

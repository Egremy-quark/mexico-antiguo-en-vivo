import type { Metadata } from "next";
import { League_Gothic, Newsreader } from "next/font/google";
import "./globals.css";

const league = League_Gothic({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-league",
});

const newsreader = Newsreader({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  adjustFontFallback: false,
});

const titulo = "México Antiguo en Vivo";
const descripcion = "Viaja por 3,000 años de historia, de los olmecas a los mexicas.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mexicoantiguo.mx"),
  title: titulo,
  description: descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    title: titulo,
    description: descripcion,
    url: "https://mexicoantiguo.mx",
    siteName: titulo,
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${league.variable} ${newsreader.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Gabarito, Manrope } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  weight: "800",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gabarito",
});

const manrope = Manrope({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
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
    <html lang="es" className={`${gabarito.variable} ${manrope.variable}`}>
      <body>
        <style>{`/* Hallmark · shape: timeline · genre: playful · theme: Squeeze · job: listen · hero: Poster · nav: none · footer: statement · imagery: type slots · posture: restrained · v2.0.0 */`}</style>
        {children}
      </body>
    </html>
  );
}

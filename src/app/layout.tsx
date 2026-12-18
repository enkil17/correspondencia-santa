import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Polo Norte",
  description:
    "Escribe tu carta navideña a Santa Claus y recibe una postal mágica directa desde el Polo Norte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="fondo-nochebuena min-h-screen font-sans text-slate-900 antialiased selection:bg-carmesi-600/20 selection:text-carmesi-800">
        {children}
      </body>
    </html>
  );
}

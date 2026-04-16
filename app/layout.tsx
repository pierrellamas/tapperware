import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import "./globals.css";

export const metadata: Metadata = {
  title: "tapperware",
  description: "Intercambia comida casera con tus vecinos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="es" className="h-full">
        <body className="h-full">{children}</body>
      </html>
    </ClerkProvider>
  );
}

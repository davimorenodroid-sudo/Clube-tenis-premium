import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import PwaRegister from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "Clube Premium | Tênis",
  description: "A experiência digital do seu clube de tênis.",
  applicationName: "Clube Premium",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Clube Premium" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  formatDetection: { telephone: false }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, themeColor: "#123d32" };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="pt-BR"><body><PwaRegister />{children}</body></html>;
}

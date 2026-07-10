import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/app-shell";
import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: {
    default: "Cardano Atlas | Ecosystem Hub",
    template: "%s | Cardano Atlas"
  },
  description:
    "A centralized Cardano ecosystem hub for projects, tooling, roadmap tracking, governance, and live network context.",
  metadataBase: new URL("https://cardano-atlas.local"),
  openGraph: {
    title: "Cardano Atlas",
    description:
      "Discover Cardano projects, tools, governance, roadmap progress, and live ecosystem signals in one place.",
    images: ["/assets/cardano-atlas-hero.png"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: "#06111f"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

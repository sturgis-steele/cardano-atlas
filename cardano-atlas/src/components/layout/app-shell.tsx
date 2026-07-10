"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, DatabaseZap, Github, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { WalletConnect } from "@/components/layout/wallet-connect";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/ecosystem", label: "Map" },
  { href: "/explore", label: "Explore" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/tools", label: "Tools" },
  { href: "/governance", label: "Governance" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Cardano Atlas home">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-glow">
              <Compass className="h-5 w-5" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold">Cardano Atlas</span>
              <span className="block text-xs text-muted-foreground">Ecosystem Hub</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  pathname === link.href && "bg-muted text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form action="/explore" className="ml-auto hidden min-w-52 max-w-72 flex-1 items-center md:flex">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="q"
                placeholder="Search projects, tools, eras"
                className="h-10 w-full rounded-md border border-border bg-card/70 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <Link
              href="https://github.com"
              className="hidden h-10 w-10 items-center justify-center rounded-md border border-border bg-card/70 transition hover:bg-muted lg:flex"
              aria-label="Open source repository placeholder"
              title="Repository placeholder"
            >
              <Github className="h-4 w-4" />
            </Link>
            <WalletConnect />
            <ThemeToggle />
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="md:hidden"
              aria-label="Open navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-border bg-background px-4 py-3 md:hidden">
            <form action="/explore" className="mb-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  name="q"
                  placeholder="Search Cardano Atlas"
                  className="h-10 w-full rounded-md border border-border bg-card/70 pl-9 pr-3 text-sm outline-none"
                />
              </div>
            </form>
            <div className="grid grid-cols-2 gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md border border-border px-3 py-2 text-sm text-muted-foreground",
                    pathname === link.href && "bg-muted text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-2">
            <DatabaseZap className="h-4 w-4 text-primary" />
            Live integrations use configured API keys; seeded fallbacks keep local development smooth.
          </div>
          <div>Cardano Atlas is community-extensible and ready for your branding assets.</div>
        </div>
      </footer>
    </div>
  );
}

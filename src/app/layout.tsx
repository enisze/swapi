import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { routes } from "@/lib/navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Star Wars Archives",
  description:
    "Explore the Star Wars universe — characters, planets, starships, and more.",
};

const navItems = [
  { href: routes.home(), label: "Home" },
  { href: routes.people(), label: "Characters" },
  { href: routes.planets(), label: "Planets" },
  { href: routes.starships(), label: "Starships" },
  { href: routes.films(), label: "Films" },
  { href: routes.species(), label: "Species" },
  { href: routes.vehicles(), label: "Vehicles" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen star-field`}
      >
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-4">
            <Link
              href={routes.home()}
              className="text-xl font-bold tracking-wider text-sw-yellow"
            >
              STAR WARS
            </Link>
            <nav className="flex gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <NuqsAdapter>
          <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
        </NuqsAdapter>
      </body>
    </html>
  );
}

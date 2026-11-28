import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SearchDialog } from "@/components/layout/search-dialog";
import { StoreProvider } from "@/components/providers/store-provider";
import { STORE_SETTINGS } from "@/lib/data/store-settings";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(STORE_SETTINGS.siteUrl),
  title: {
    default: "ZEDORA — Digital Creative Store",
    template: "%s — ZEDORA",
  },
  description:
    "Create Beyond Limits. Independent digital creative store offering Minecraft-inspired motion graphics, original character skins, and pixel-art templates.",
  openGraph: {
    title: "ZEDORA — Create Beyond Limits.",
    description:
      "Discover creative digital assets designed for creators, editors, and gamers.",
    type: "website",
    siteName: "ZEDORA",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZEDORA — Digital Creative Store",
    description:
      "Creative digital assets designed for gamers, Minecraft content creators, video editors, and digital designers.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#222222" },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem('zedora-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sora.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <StoreProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchDialog />
        </StoreProvider>
      </body>
    </html>
  );
}

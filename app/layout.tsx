import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CookieBanner } from "@/components/layout/cookie-banner";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hungary Wakeboardozás – A Magyar Wakeboard Világa",
  description:
    "Fedezd fel a wakeboardozás világát Magyarországon. Technikák, történelem, felszerelések és tippek kezdőknek és haladóknak egyaránt.",
  keywords: [
    "wakeboardozás",
    "wakeboard",
    "Magyarország",
    "vizisport",
    "kábeles wakeboard",
    "boat wakeboard",
    "wakeboard technikák",
  ],
  authors: [{ name: "Hungary Wakeboardozás" }],
  openGraph: {
    title: "Hungary Wakeboardozás",
    description: "A Magyar Wakeboard Világa",
    url: "https://hungarywakeboardozas.com",
    siteName: "Hungary Wakeboardozás",
    locale: "hu_HU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hungary Wakeboardozás",
    description: "A Magyar Wakeboard Világa",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://hungarywakeboardozas.com"),
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${inter.variable} bg-background`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="font-sans antialiased bg-background text-foreground"
        suppressHydrationWarning
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}

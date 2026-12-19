import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./site-shell.css";
import SiteShell from "./components/SiteShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Heiyu Digital | Dublin Web Apps",
  description: "Dublin-based high-performance web apps and systems.",
  verification: {
    google: "NRtudc68IJ9OR9WiLTIgUYK6gh3ACq6SOYikxjIOIoY",
  },
  other: {
    "google-adsense-account": "ca-pub-5334553173304707",
  },
  icons: {
    icon: "/favicon.ico",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteShell>{children}</SiteShell>

        {/* GA4 – HeiyuDigital */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PEQTXVDQ3V"
          strategy="afterInteractive"
        />
        <Script id="ga-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PEQTXVDQ3V', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </body>
    </html>
  );
}


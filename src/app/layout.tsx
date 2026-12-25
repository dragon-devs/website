import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import type React from "react";
import BackToTopButton from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import MinimalNavbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { jsonLd, organizationSchema, websiteSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage_Grotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  // Width is what makes the headlines: Bricolage at its narrowest, set huge.
  axes: ["wdth", "opsz"],
  subsets: ["latin"],
});

const TITLE = "dragondevs | Web, Mobile & Custom Software Studio";
const DESCRIPTION =
  "dragondevs designs, builds and maintains websites, web apps, mobile apps and custom software. A small studio where you talk to the engineers who build it.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dragondevs.co"),
  title: { default: TITLE, template: "%s | dragondevs" },
  description: DESCRIPTION,
  // Homepage only. Every other page sets its own through pageMeta().
  alternates: { canonical: "/" },
  // No `images`: app/opengraph-image.png is the share image.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "dragondevs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@dragondevs_",
  },
  icons: { apple: "/apple-icon.png" },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/apple-icon.png" />

        {/* Plain <script>, not next/script — structured data has to be in the
			    server-rendered HTML. next/script defers to afterInteractive, which
			    injects it client-side where crawlers may never see it. */}
        <script {...jsonLd(organizationSchema)} />
        <script {...jsonLd(websiteSchema)} />

        {/* ✅ Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
						(function(w,d,s,l,i){
							w[l]=w[l]||[];
							w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
							var f=d.getElementsByTagName(s)[0],
							j=d.createElement(s),
							dl=l!='dataLayer'?'&l='+l:'';
							j.async=true;
							j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
							f.parentNode.insertBefore(j,f);
						})(window,document,'script','dataLayer','GTM-MLLSL7RX');
					`}
        </Script>
      </head>

      <body
        className={`${geistSans.variable} ${bricolage_Grotesque.variable} antialiased relative overflow-x-clip`}
      >
        {/* ✅ Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            title="Google Tag Manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-MLLSL7RX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Footer />
          <BackToTopButton />
          <MinimalNavbar />
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}

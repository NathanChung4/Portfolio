import type { Metadata, Viewport } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";
import { twMerge } from "tailwind-merge";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
});

const SITE_URL = "https://nathanchung.vercel.app";
const DESCRIPTION =
  "Computer Science student at Texas A&M and former AMD software engineer intern. I build backend systems, AI tooling, and open-source C++.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nathan Chung · Software Engineer",
    template: "%s · Nathan Chung",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Nathan Chung",
    title: "Nathan Chung · Software Engineer",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Chung · Software Engineer",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

// Only load Google Analytics when a real measurement ID is configured,
// so local runs (G-XXXXXXXXXX placeholder) don't log a failed request.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const hasAnalytics = !!GA_ID && !GA_ID.includes("XXXX");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {hasAnalytics && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={twMerge(
          inter.variable,
          calistoga.variable,
          "bg-gray-900 text-white antialiased font-sans"
        )}
      >
        {children}
      </body>
    </html>
  );
}

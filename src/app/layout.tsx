import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { SupportButton } from "@/components/site/support-button";
import { siteSettings } from "@/lib/site-settings";
import "./globals.css";
import { SITE_URL } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // set NEXT_PUBLIC_SITE_URL for the custom domain
  title: {
    default: "Blaze Digital Hub — Premium Digital Products by Ernie Blaze",
    template: "%s | Blaze Digital Hub",
  },
  description:
    "Practical guides, courses and kits for Nigerians — AI skills, jobs, exams, business, home and health. Instant delivery, secure Paystack checkout.",
  keywords: [
    "digital products Nigeria",
    "JAMB study pack",
    "AI skills Nigeria",
    "small business Nigeria",
    "student hustle",
    "Ernie Blaze",
  ],
  openGraph: {
    title: "Blaze Digital Hub",
    description:
      "Practical guides, courses and kits for Nigerians — AI skills, jobs, exams, business, home and health.",
    type: "website",
    locale: "en_NG",
    siteName: "Blaze Digital Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blaze Digital Hub",
    description:
      "Practical guides, courses and kits for Nigerians — AI skills, jobs, exams, business, home and health.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Blaze Digital Hub",
              url: SITE_URL,
            }),
          }}
        />
        {/* Dark by default for the premium feel; users can toggle from the navbar */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <SupportButton email={siteSettings.contactEmail} />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

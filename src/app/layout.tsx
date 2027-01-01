import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dofacle.com"),
  title: { default: "DOFACLE — Digital Engineering for What's Next", template: "%s | DOFACLE" },
  description: "DOFACLE brings product thinking and engineering together across web experiences, AI-enabled workflows, digital growth, and connected business systems.",
  applicationName: "DOFACLE",
  icons: { icon: "/VV.png", shortcut: "/VV.png", apple: "/VV.png" },
  openGraph: {
    type: "website", siteName: "DOFACLE",
    title: "DOFACLE — Digital Engineering for What's Next",
    description: "We engineer digital experiences that make businesses more intelligent, capable and competitive.",
    url: "https://dofacle.com",
  },
  twitter: { card: "summary_large_image", title: "DOFACLE — Digital Engineering for What's Next", description: "Thoughtful technology. Useful progress." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>;
}

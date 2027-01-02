import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GlassDoorIntro } from "@/components/brand-site";
import "./globals.css";
import "./brand-site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dofacle.com"),
  title: { default: "DOFACLE — Intelligence, engineered for what comes next.", template: "%s | DOFACLE" },
  description: "DOFACLE provides AI agents, SEO and AI-powered websites for businesses ready to move forward.",
  applicationName: "DOFACLE",
  icons: { icon: "/DOFACLE_LOGO.png", shortcut: "/DOFACLE_LOGO.png", apple: "/DOFACLE_LOGO.png" },
  openGraph: { type: "website", siteName: "DOFACLE", title: "DOFACLE — Intelligence, engineered for what comes next.", description: "AI agents, SEO and AI-powered websites.", url: "https://dofacle.com" },
  twitter: { card: "summary_large_image", title: "DOFACLE — Intelligence, engineered for what comes next.", description: "AI agents, SEO and AI-powered websites." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><GlassDoorIntro />{children}<SiteFooter /></body></html>;
}

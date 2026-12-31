import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dofacle.com"),
  title: {
    default: "DOFACLE — Digital Engineering for What's Next",
    template: "%s | DOFACLE",
  },
  description:
    "DOFACLE engineers intelligent digital products and business growth systems through web engineering, AI, automation and digital strategy.",
  applicationName: "DOFACLE",
  openGraph: {
    type: "website",
    siteName: "DOFACLE",
    title: "DOFACLE — Digital Engineering for What's Next",
    description:
      "We engineer digital experiences that make businesses more intelligent, capable and competitive.",
    url: "https://dofacle.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anvseta.com"),
  title: {
    default: "Anvseta Ventures | One Place. Multiple Options.",
    template: "%s | Anvseta Ventures",
  },
  description:
    "Anvseta connects organisations with graduate and experienced technology talent through focused IT recruitment and talent acquisition.",
  openGraph: {
    title: "Anvseta Ventures | One Place. Multiple Options.",
    description:
      "Focused IT recruitment and talent acquisition, with thoughtful options for what comes next.",
    url: "https://www.anvseta.com",
    siteName: "Anvseta Ventures",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html className={`${inter.variable} ${manrope.variable}`} lang="en">
      <body>{children}</body>
    </html>
  );
}

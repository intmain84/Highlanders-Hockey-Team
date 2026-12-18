import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StateWrapper from "@/components/StateWrapper";
import UnderConstruction from "@/components/UnderConstruction";
import { SHOW_UNDER_CONSTRUCTION, NOINDEX } from "@/lib/site-config";

const mainFont = Inter({
  variable: "--font-main",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Highlanders",
  description: "Highlanders",
  robots: NOINDEX ? { index: false, follow: false } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mainFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background">
        {SHOW_UNDER_CONSTRUCTION ? (
          <UnderConstruction />
        ) : (
          <StateWrapper>{children}</StateWrapper>
        )}
      </body>
    </html>
  );
}

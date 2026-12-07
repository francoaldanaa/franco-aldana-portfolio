import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Franco Aldana — Senior iOS Engineer",
  description:
    "Software engineer with 10+ years of experience, previously at Reddit and Mercado Libre. Building native experiences that make complex products feel simple.",
  openGraph: {
    title: "Franco Aldana — Senior iOS Engineer",
    description:
      "Software engineer with 10+ years of experience, previously at Reddit and Mercado Libre. Building native experiences that make complex products feel simple.",
    type: "website",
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
      className={`${inter.variable} h-full font-sans antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
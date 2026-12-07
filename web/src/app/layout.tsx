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
    "Portfolio showcasing native iOS engineering — craftsmanship, performance, and delightful interactions.",
  openGraph: {
    title: "Franco Aldana — Senior iOS Engineer",
    description:
      "Portfolio showcasing native iOS engineering — craftsmanship, performance, and delightful interactions.",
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
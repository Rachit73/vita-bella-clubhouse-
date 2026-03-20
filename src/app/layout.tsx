import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vita Bella Clubhouse | Luxury Social & Wellness",
  description: "Experience the Indo-Mediterranean lifestyle in the heart of Maharashtra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground selection:bg-terracotta selection:text-white">
        {children}
        <div className="mist-overlay" />
      </body>
    </html>
  );
}

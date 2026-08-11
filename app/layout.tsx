import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "./_components/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nepal Ride — Nepal's Leading Fleet Management & Ride-Sharing Company",
  description:
    "Nepal's largest fleet management company connecting riders, drivers, and food delivery partners across every corner of Nepal. Official Yango Fleet Partner.",
  icons: {
    icon: [{ url: "/logo.jpeg", type: "image/jpeg" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

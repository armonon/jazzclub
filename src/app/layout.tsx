import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from '../components/ui/Navbar';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Jazz Experience",
  description: "A creative community platform for jazz, art, and culture in Los Angeles.",
  openGraph: {
    title: "The Jazz Experience",
    description: "A creative community platform for jazz, art, and culture in Los Angeles.",
    url: "https://thejazzexperience.com",
    siteName: "The Jazz Experience",
    images: [
      {
        url: "/jazz-hero.jpg",
        width: 1200,
        height: 630,
        alt: "The Jazz Experience Hero",
      },
    ],
    locale: "en_US",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}

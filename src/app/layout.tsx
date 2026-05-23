import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Marvelbet Sports Betting and Casino in Bangladesh | MarvelBet 2026",

  description:
    "Marvelbet offers premium sports betting and online casino games in Bangladesh with live casino, slots, cricket betting, and secure gaming experience. Licensed by Curacao eGaming and designed for modern online players.",

  keywords: [
    "marvelbet",
    "marvelbet bangladesh",
    "marvelbet casino",
    "sports betting bangladesh",
    "online casino bangladesh",
    "cricket betting",
    "live casino",
    "slot games",
    "sportsbook",
    "online betting",
    "casino games",
    "teen patti",
    "aviator game",
    "real cash games",
    "mobile betting app",
    "curacao egaming",
    "live dealer games",
    "bangladesh betting site",
    "online gaming platform",
    "marvelbet 2026",
  ],
 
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/shared/Navbar";
import { CompareProvider } from "@/context/CompareContext";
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
  title: "Universities Hub",
  description: "Find and compare universities worldwide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CompareProvider>
          {/* header */}
          <header className="max-w-7xl w-11/12 mx-auto">
            <React.Suspense fallback={null}>
              <Navbar />
            </React.Suspense>
          </header>

          {/* main */}
          <main className="max-w-7xl w-11/12 mx-auto min-h-[calc(100vh-88px)]">
            {children}
          </main>

          {/* footer */}
          <footer>{/* empty */}</footer>
        </CompareProvider>
      </body>
    </html>
  );
}

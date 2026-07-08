import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Blind Conversation",
  description:
    "A social experiment. Match by interest. Chat anonymously. No profiles, no photos, zero persistence.",
};

import { Providers } from "../providers";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HDGFWMETXC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HDGFWMETXC');
          `}
        </Script>
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-gray-100 text-black`} style={{backgroundColor: '#f5f5f5', color: '#000000'}}>
        <Providers>
          <div className="flex bg-gray-100 min-h-screen" style={{backgroundColor: '#f5f5f5'}}>
            <Sidebar />
            <main className="flex-1 md:ml-64 pb-24 md:pb-0 w-full">
              {children}
            </main>
          </div>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

import { Plus_Jakarta_Sans } from "next/font/google";
import SiteHeader from "../components/site-header";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});


export const metadata: Metadata = {
  title: "towa",
  description: "Pesan tiket bioskop dengan mudah di towa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-surface text-on-surface">
        <div className="mx-auto w-full max-w-md min-h-screen flex flex-col relative bg-white shadow-xl md:max-w-none md:bg-transparent md:shadow-none">
          <SiteHeader />
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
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
  title: "Family Dental Care Toronto | Gentle, Affordable, Trusted Dentist",
  description: "Trusted family dental clinic in Toronto, ON. Experienced dentists, modern equipment, gentle care for all ages. Book your appointment today. Serving Toronto families since day one.",
  keywords: "dentist Toronto, family dentist Toronto, dental clinic Toronto, teeth cleaning Toronto, emergency dentist Toronto",
  openGraph: {
    title: "Family Dental Care Toronto | Gentle, Affordable, Trusted Dentist",
    description: "Trusted family dental clinic in Toronto, ON. Book your appointment today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

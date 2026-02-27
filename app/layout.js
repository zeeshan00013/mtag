import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
export const metadata = {
  title: "MTAG Islamabad – Motorcycle M-Tag Registration Portal 2026",
  description:
    "Get complete information about motorcycle M-Tag registration in Islamabad. Deadline February 28, 2026. Learn how to apply, required documents, centers, FAQs & updates.",
  keywords: [
    "MTAG Islamabad",
    "Motorcycle M-Tag",
    "Islamabad M-Tag 2026",
    "How to get M-Tag",
    "M-Tag registration",
  ],
  openGraph: {
    title: "MTAG Islamabad – Official Motorcycle Tagging Information",
    description:
      "Step-by-step guide for Islamabad motorcycle M-Tag registration. Avoid fines and enforcement.",
    url: "https://www.yourdomain.com",
    siteName: "MTAG Islamabad Portal",
    images: [
      {
        url: "/banner.jpg",
        width: 1200,
        height: 630,
        alt: "MTAG Islamabad",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  alternates: {
    canonical: "https://www.yourdomain.com",
  },
};

import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

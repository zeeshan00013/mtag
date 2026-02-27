import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "MTAG Islamabad – Motorcycle M-Tag Registration Portal 2026",
  description:
    "Get complete information about motorcycle M-Tag registration in Islamabad. Final deadline February 28, 2026. Learn how to apply, required documents, registration centers, FAQs, and latest MTAG enforcement updates.",
  keywords: [
    "MTAG Islamabad",
    "Motorcycle M-Tag Islamabad",
    "M-Tag registration 2026",
    "Islamabad bike M-Tag",
    "How to apply for M-Tag",
    "M-Tag requirements",
    "M-Tag deadline 2026",
    "mtagbikeislamabad.pk",
  ],

  metadataBase: new URL("https://www.mtagbikeislamabad.pk/"),

  openGraph: {
    title: "MTAG Islamabad – Official Motorcycle M-Tag Registration Guide",
    description:
      "Step-by-step instructions for motorcycle M-Tag registration in Islamabad. Avoid fines, verification problems, and enforcement issues.",
    url: "https://www.mtagbikeislamabad.pk/",
    siteName: "MTAG Islamabad – Official Portal",
    images: [
      {
        url: "/banner.jpg",
        width: 1200,
        height: 630,
        alt: "MTAG Islamabad Portal",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "MTAG Islamabad – Motorcycle Registration Portal 2026",
    description:
      "Your complete guide to motorcycle M-Tag registration in Islamabad. Deadline February 28, 2026.",
    images: ["/banner_1.webp"],
    site: "@mtagbikeislamabad",
  },

  alternates: {
    canonical: "https://www.mtagbikeislamabad.pk/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="atm9feOM2vW5lSxZ-xK7awwBRUk-BBgyfivHnmOEzlg"
        />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

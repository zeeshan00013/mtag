import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import JsonLd from "./components/JsonLd";
import { SITE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Online E-Challan Check & M-Tag Guide | Punjab, Islamabad",
    template: `%s | ${SITE.shortName}`,
  },
  description:
    "Check e-challan online in Punjab and Islamabad by vehicle number, pay fines, and get M-Tag registration help. Independent, easy guide.",
  applicationName: SITE.name,
  verification: { google: SITE.googleSiteVerification },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#15803d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-PK">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

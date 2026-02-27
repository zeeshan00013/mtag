"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white pt-12 pb-6 mt-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">
        {/* LOGO + ABOUT */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            MTAG Islamabad
          </h2>
          <p className="mt-4 leading-7 text-gray-200">
            MTAG Islamabad is a dedicated information portal created to help
            motorcycle riders understand the complete M-Tag system, registration
            requirements, deadlines, enforcement rules, and official updates.
            <br />
            <br />
            Our goal is to simplify the process and provide verified information
            so every rider can register without confusion, delays, or
            misinformation.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-200">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/what-is-mtag" className="hover:text-white">
                What is M-Tag?
              </Link>
            </li>
            <li>
              <Link href="/mtag-requirements" className="hover:text-white">
                Requirements
              </Link>
            </li>
            <li>
              <Link href="/how-to-apply" className="hover:text-white">
                How to Apply
              </Link>
            </li>
            <li>
              <Link href="/centers" className="hover:text-white">
                Centers
              </Link>
            </li>
            <li>
              <Link href="/deadline-enforcement" className="hover:text-white">
                Deadline & Enforcement
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/news-updates" className="hover:text-white">
                News & Alerts
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Support & Contact</h3>
          <ul className="space-y-3 text-gray-200">
            <li>
              <strong>Helpline:</strong> 051-111-638-824
            </li>
            <li>
              <strong>Email:</strong> info@mtagislamabad.pk
            </li>
            <li>
              <strong>Hours:</strong> 8 AM – 8 PM (7 Days)
            </li>
            <li>
              <strong>Location:</strong> Excise Office, H-9 Islamabad
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-green-700 mt-10 pt-4">
        <p className="text-center text-sm text-gray-300">
          © {new Date().getFullYear()} MTAG Islamabad Portal. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

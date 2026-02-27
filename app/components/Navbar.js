"use client";

import { useState } from "react";
import Link from "next/link";
import { IoMenu, IoClose } from "react-icons/io5";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN"); // EN | UR

  const toggleLang = () => {
    setLang(lang === "EN" ? "UR" : "EN");
  };

  return (
    <nav className="bg-green-700 text-white sticky top-0 z-50 shadow">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="font-extrabold text-2xl tracking-wide">
          <Image
            src="/logo.webp" // <-- place your logo inside /public folder
            alt="MTAG Islamabad Logo"
            className="w-52 h-10 object-contain"
            width={300}
            height={300}
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 text-sm font-semibold">
            <li>
              <Link href="/" className="hover:text-gray-200">
                {lang === "EN" ? "Home" : "ہوم"}
              </Link>
            </li>
            <li>
              <Link href="/what-is-mtag" className="hover:text-gray-200">
                {lang === "EN" ? "What is M-Tag?" : "ایم ٹیگ کیا ہے؟"}
              </Link>
            </li>
            <li>
              <Link href="/mtag-requirements" className="hover:text-gray-200">
                {lang === "EN" ? "Requirements" : "ضروریات"}
              </Link>
            </li>
            <li>
              <Link href="/how-to-apply" className="hover:text-gray-200">
                {lang === "EN" ? "How to Apply" : "درخواست کا طریقہ"}
              </Link>
            </li>
            <li>
              <Link href="/centers" className="hover:text-gray-200">
                {lang === "EN" ? "Centers" : "سینٹرز"}
              </Link>
            </li>
            <li>
              <Link
                href="/deadline-enforcement"
                className="hover:text-gray-200"
              >
                {lang === "EN" ? "Deadline" : "ڈیڈ لائن"}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-gray-200">
                {lang === "EN" ? "FAQs" : "سوالات"}
              </Link>
            </li>
            <li>
              <Link href="/news-updates" className="hover:text-gray-200">
                {lang === "EN" ? "News" : "خبریں"}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-200">
                {lang === "EN" ? "Contact" : "رابطہ"}
              </Link>
            </li>
          </ul>

          {/* LANGUAGE SWITCHER */}
          <button
            onClick={toggleLang}
            className="bg-white text-green-700 px-3 py-1 rounded font-bold shadow hover:bg-gray-100 transition"
          >
            {lang === "EN" ? "اردو" : "EN"}
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl focus:outline-none"
        >
          {open ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-green-800 text-white transition-all duration-300 overflow-hidden ${
          open ? "max-h-[600px] py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 px-6 text-base font-semibold">
          <li>
            <Link href="/" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Home" : "ہوم"}
            </Link>
          </li>
          <li>
            <Link href="/what-is-mtag" onClick={() => setOpen(false)}>
              {lang === "EN" ? "What is M-Tag?" : "ایم ٹیگ کیا ہے؟"}
            </Link>
          </li>
          <li>
            <Link href="/mtag-requirements" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Requirements" : "ضروریات"}
            </Link>
          </li>
          <li>
            <Link href="/how-to-apply" onClick={() => setOpen(false)}>
              {lang === "EN" ? "How to Apply" : "درخواست کا طریقہ"}
            </Link>
          </li>
          <li>
            <Link href="/centers" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Centers" : "سینٹرز"}
            </Link>
          </li>
          <li>
            <Link href="/deadline-enforcement" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Deadline" : "ڈیڈ لائن"}
            </Link>
          </li>
          <li>
            <Link href="/faq" onClick={() => setOpen(false)}>
              {lang === "EN" ? "FAQs" : "سوالات"}
            </Link>
          </li>
          <li>
            <Link href="/news-updates" onClick={() => setOpen(false)}>
              {lang === "EN" ? "News" : "خبریں"}
            </Link>
          </li>
          <li>
            <Link href="/contact" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Contact" : "رابطہ"}
            </Link>
          </li>
        </ul>

        {/* MOBILE LANGUAGE SWITCHER */}
        <div className="px-6 mt-4">
          <button
            onClick={toggleLang}
            className="bg-white text-green-700 w-full py-2 rounded font-bold shadow hover:bg-gray-100 transition"
          >
            {lang === "EN" ? "اردو" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
}

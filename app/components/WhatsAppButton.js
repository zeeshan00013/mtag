import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/lib/site";

export default function WhatsAppButton() {
  const cls =
    "fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green-800";
  if (!SITE.whatsapp) {
    return (
      <Link href="/contact" aria-label="Contact us" className={cls}>
        <FaWhatsapp size={30} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cls}
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}

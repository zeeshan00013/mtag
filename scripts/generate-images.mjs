// Generates branded 1200x630 WebP illustrations into public/images.
// Run: node scripts/generate-images.mjs
// Replace any file with a real photo/screenshot later (keep the same file name).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const OUT = new URL("../public/images/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const art = {
  plate: (t) => `
    <rect x="740" y="190" width="360" height="190" rx="22" fill="#fff"/>
    <rect x="758" y="208" width="324" height="154" rx="14" fill="none" stroke="#14532d" stroke-width="5"/>
    <text x="920" y="262" font-size="26" font-weight="700" fill="#15803d" text-anchor="middle" font-family="Arial">${esc(t ?? "PUNJAB")}</text>
    <text x="920" y="330" font-size="64" font-weight="800" fill="#052e16" text-anchor="middle" font-family="Arial" letter-spacing="4">LEA-1234</text>
    <g transform="translate(1010 400) rotate(-10)">
      <rect x="-120" y="-34" width="240" height="68" rx="10" fill="none" stroke="#fcd34d" stroke-width="6"/>
      <text x="0" y="14" font-size="36" font-weight="800" fill="#fcd34d" text-anchor="middle" font-family="Arial">E-CHALLAN</text>
    </g>`,
  tag: () => `
    <rect x="770" y="170" width="300" height="290" rx="28" fill="#fff"/>
    <rect x="810" y="215" width="220" height="140" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="5"/>
    <rect x="840" y="245" width="60" height="44" rx="6" fill="#15803d"/>
    <path d="M930 255 q25 30 0 60 M955 240 q40 45 0 90 M980 225 q55 60 0 120" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
    <text x="920" y="415" font-size="40" font-weight="800" fill="#052e16" text-anchor="middle" font-family="Arial">M-TAG</text>`,
  camera: () => `
    <rect x="905" y="250" width="18" height="260" fill="#fff"/>
    <rect x="780" y="170" width="250" height="110" rx="20" fill="#fff"/>
    <circle cx="815" cy="225" r="34" fill="#052e16"/><circle cx="815" cy="225" r="16" fill="#38bdf8"/>
    <circle cx="1000" cy="200" r="9" fill="#ef4444"/>
    <path d="M790 270 L640 470 L900 470 Z" fill="#fcd34d" opacity="0.35"/>
    <text x="905" y="560" font-size="30" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">AI · SAFE CITY</text>`,
  road: () => `
    <path d="M760 560 L880 120 L960 120 L1120 560 Z" fill="#1e293b"/>
    <path d="M920 140 L920 190 M920 240 L920 310 M920 370 L920 460 M920 510 L920 560" stroke="#fcd34d" stroke-width="10"/>
    <circle cx="1060" cy="170" r="62" fill="#fff" stroke="#dc2626" stroke-width="14"/>
    <text x="1060" y="190" font-size="54" font-weight="800" fill="#0f172a" text-anchor="middle" font-family="Arial">120</text>`,
  table: () => `
    <rect x="740" y="150" width="380" height="340" rx="22" fill="#fff"/>
    <rect x="740" y="150" width="380" height="64" rx="22" fill="#dcfce7"/>
    <text x="770" y="193" font-size="28" font-weight="800" fill="#14532d" font-family="Arial">Violation</text>
    <text x="1090" y="193" font-size="28" font-weight="800" fill="#14532d" text-anchor="end" font-family="Arial">Rs</text>
    ${[0, 1, 2, 3].map((i) => `<rect x="770" y="${245 + i * 60}" width="${200 - i * 25}" height="18" rx="9" fill="#cbd5e1"/><rect x="1010" y="${245 + i * 60}" width="80" height="18" rx="9" fill="#86efac"/>`).join("")}`,
  city: (t) => `
    ${[[740, 300, 70, 230], [820, 220, 80, 310], [910, 270, 60, 260], [980, 180, 70, 350], [1060, 320, 60, 210]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" opacity="0.92"/>`).join("")}
    <rect x="700" y="530" width="440" height="10" fill="#fcd34d"/>
    <text x="920" y="595" font-size="44" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">${esc(t)}</text>`,
  pay: () => `
    <rect x="790" y="140" width="230" height="400" rx="34" fill="#fff"/>
    <rect x="812" y="190" width="186" height="290" rx="10" fill="#dcfce7"/>
    <text x="905" y="270" font-size="30" font-weight="800" fill="#14532d" text-anchor="middle" font-family="Arial">PSID</text>
    <rect x="835" y="300" width="140" height="18" rx="9" fill="#86efac"/>
    <rect x="835" y="400" width="140" height="50" rx="12" fill="#15803d"/>
    <text x="905" y="434" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">PAY</text>`,
  info: () => `
    <circle cx="920" cy="320" r="170" fill="#fff"/>
    <text x="920" y="390" font-size="200" font-weight="800" fill="#15803d" text-anchor="middle" font-family="Georgia">i</text>`,
};

function card({ file, lines, kicker, icon, arg }) {
  const text = lines
    .map((l, i) => `<text x="80" y="${250 + i * 74}" font-size="62" font-weight="800" fill="#fff" font-family="Arial">${esc(l)}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14532d"/><stop offset="1" stop-color="#16a34a"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <circle cx="1150" cy="-40" r="260" fill="#fff" opacity="0.06"/><circle cx="60" cy="640" r="200" fill="#fff" opacity="0.05"/>
    <text x="80" y="150" font-size="26" font-weight="700" fill="#fcd34d" font-family="Arial" letter-spacing="3">${esc(kicker)}</text>
    ${text}
    <text x="80" y="570" font-size="24" fill="#dcfce7" font-family="Arial">mtagbikeislamabad.pk · independent guide</text>
    ${art[icon](arg)}
  </svg>`;
  return sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(OUT + file);
}

const IMAGES = [
  { file: "e-challan-check-online-punjab-islamabad.webp", kicker: "STEP-BY-STEP GUIDE", lines: ["Online E-Challan", "Check", "Punjab & Islamabad"], icon: "plate" },
  { file: "bike-e-challan-check-punjab.webp", kicker: "MOTORCYCLE · E-BIKE", lines: ["Bike Challan", "Check Online"], icon: "plate" },
  { file: "car-e-challan-check-punjab.webp", kicker: "CARS · PUNJAB & ICT", lines: ["Car E-Challan", "Check Online"], icon: "plate" },
  { file: "punjab-e-challan-check-by-vehicle-number.webp", kicker: "PSCA PORTAL", lines: ["Punjab E-Challan", "Check by", "Vehicle Number"], icon: "plate" },
  { file: "islamabad-e-challan-check-itp.webp", kicker: "ISLAMABAD TRAFFIC POLICE", lines: ["Islamabad", "E-Challan Check"], icon: "plate", arg: "ISLAMABAD" },
  { file: "ai-camera-challan-safe-city-punjab.webp", kicker: "SAFE CITY CAMERAS", lines: ["AI Camera", "Challan: Photo", "& Review"], icon: "camera" },
  { file: "motorway-e-challan-check-nhmp.webp", kicker: "NHMP · MOTORWAYS", lines: ["Motorway", "E-Challan Check"], icon: "road" },
  { file: "traffic-challan-fines-list-punjab.webp", kicker: "BIKE · CAR · RICKSHAW", lines: ["Traffic Challan", "Fines List"], icon: "table" },
  { file: "lahore-e-challan-check.webp", kicker: "CITY GUIDE", lines: ["E-Challan Check", "Lahore"], icon: "city", arg: "LAHORE" },
  { file: "rawalpindi-e-challan-check.webp", kicker: "CITY GUIDE", lines: ["E-Challan Check", "Rawalpindi"], icon: "city", arg: "RAWALPINDI" },
  { file: "faisalabad-e-challan-check.webp", kicker: "CITY GUIDE", lines: ["E-Challan Check", "Faisalabad"], icon: "city", arg: "FAISALABAD" },
  { file: "multan-e-challan-check.webp", kicker: "CITY GUIDE", lines: ["E-Challan Check", "Multan"], icon: "city", arg: "MULTAN" },
  { file: "sialkot-e-challan-check.webp", kicker: "CITY GUIDE", lines: ["E-Challan Check", "Sialkot"], icon: "city", arg: "SIALKOT" },
  { file: "what-is-m-tag-rfid-sticker.webp", kicker: "M-TAG EXPLAINED", lines: ["What is", "M-Tag?"], icon: "tag" },
  { file: "m-tag-registration-islamabad.webp", kicker: "STEP-BY-STEP", lines: ["M-Tag", "Registration", "Islamabad"], icon: "tag" },
  { file: "m-tag-requirements-documents.webp", kicker: "CHECKLIST", lines: ["M-Tag", "Requirements &", "Documents"], icon: "tag" },
  { file: "m-tag-centers-islamabad-rawalpindi.webp", kicker: "LOCATIONS & TIMINGS", lines: ["M-Tag Centers", "Islamabad &", "Rawalpindi"], icon: "tag" },
  { file: "m-tag-helpline-number.webp", kicker: "GET HELP SAFELY", lines: ["M-Tag", "Helpline"], icon: "info" },
  { file: "m-tag-recharge-balance.webp", kicker: "BALANCE & TOP-UP", lines: ["M-Tag", "Recharge"], icon: "pay" },
  { file: "m-tag-enforcement-islamabad.webp", kicker: "CURRENT STATUS", lines: ["M-Tag", "Enforcement", "in Islamabad"], icon: "tag" },
  { file: "m-tag-e-challan-news-updates.webp", kicker: "DATED TIMELINE", lines: ["M-Tag & Challan", "News Updates"], icon: "info" },
  { file: "how-to-check-bike-challan-online-punjab.webp", kicker: "BLOG · HOW TO", lines: ["How to Check", "Bike Challan", "Online in Punjab"], icon: "plate" },
  { file: "how-to-get-m-tag-in-islamabad.webp", kicker: "BLOG · HOW TO", lines: ["How to Get", "M-Tag in", "Islamabad"], icon: "tag" },
  { file: "how-to-pay-e-challan-online.webp", kicker: "BLOG · HOW TO", lines: ["How to Pay", "E-Challan", "Online"], icon: "pay" },
  { file: "how-to-contest-wrong-e-challan.webp", kicker: "BLOG · HOW TO", lines: ["How to Contest", "a Wrong", "E-Challan"], icon: "camera" },
  { file: "e-challan-check-with-picture-punjab.webp", kicker: "BLOG · HOW TO", lines: ["See Your", "E-Challan", "Picture"], icon: "camera" },
  { file: "about-mtag-bike-islamabad.webp", kicker: "ABOUT US", lines: ["Independent", "Road-Rules", "Guide"], icon: "info" },
];

await Promise.all(IMAGES.map(card));

// Square logo for Organization schema
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#15803d"/><rect x="6" y="11" width="24" height="14" rx="3" fill="#fff"/><path d="M11.5 18.2l3.2 3.1 7-7" fill="none" stroke="#15803d" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
await sharp(Buffer.from(logo)).png().toFile(new URL("../public/logo-512.png", import.meta.url).pathname);
console.log(`generated ${IMAGES.length} images + logo`);

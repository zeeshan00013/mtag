// Registry of every page: used by the header menu, breadcrumbs, "Related guides",
// the hub's link grid and sitemap.xml. Add new pages here.

export const ROUTES = {
  "/": { label: "Home", group: "site" },

  // E-challan hub + sub-pages
  "/e-challan-check": {
    label: "E-Challan Check",
    group: "challan",
    blurb: "Step-by-step: check any challan online by vehicle number and CNIC.",
  },
  "/bike-challan-check": {
    label: "Bike Challan Check",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Motorcycle and e-bike challan check by number plate.",
  },
  "/car-challan-check": {
    label: "Car Challan Check",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Check car e-challans in Punjab and Islamabad.",
  },
  "/punjab-e-challan-check": {
    label: "Punjab E-Challan",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "PSCA e-challan check by vehicle number, anywhere in Punjab.",
  },
  "/islamabad-e-challan-check": {
    label: "Islamabad E-Challan",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Islamabad Traffic Police (ITP) challans: check and pay.",
  },
  "/ai-camera-challan": {
    label: "AI Camera Challan",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Safe City camera challans, the photo evidence and the review portal.",
  },
  "/motorway-challan-check": {
    label: "Motorway Challan",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Motorway (NHMP) speeding and lane challans explained.",
  },
  "/challan-fines-list": {
    label: "Challan Fines List",
    group: "challan",
    parent: "/e-challan-check",
    blurb: "Traffic fine amounts for bikes and cars, with sources.",
  },

  // City pages
  "/e-challan-check/lahore": {
    label: "Lahore",
    group: "city",
    parent: "/e-challan-check",
    blurb: "Lahore e-challan check, hotspots and CTO office.",
  },
  "/e-challan-check/rawalpindi": {
    label: "Rawalpindi",
    group: "city",
    parent: "/e-challan-check",
    blurb: "Rawalpindi Safe City e-challans and the twin-city confusion.",
  },
  "/e-challan-check/faisalabad": {
    label: "Faisalabad",
    group: "city",
    parent: "/e-challan-check",
    blurb: "Faisalabad camera challans since November 2025.",
  },
  "/e-challan-check/multan": {
    label: "Multan",
    group: "city",
    parent: "/e-challan-check",
    blurb: "Multan e-challan check and common local violations.",
  },
  "/e-challan-check/sialkot": {
    label: "Sialkot",
    group: "city",
    parent: "/e-challan-check",
    blurb: "Sialkot e-challan check, cantonment roads and paying.",
  },

  // M-Tag
  "/what-is-m-tag": {
    label: "What is M-Tag?",
    group: "mtag",
    blurb: "How the RFID M-Tag sticker works and who needs one.",
  },
  "/m-tag-registration": {
    label: "M-Tag Registration",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "Steps, documents and fee for M-Tag registration.",
  },
  "/mtag-requirements": {
    label: "M-Tag Requirements",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "Document checklist and reasons applications get rejected.",
  },
  "/m-tag-centers": {
    label: "M-Tag Centers",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "M-Tag centres in Islamabad & Rawalpindi, timings, map.",
  },
  "/m-tag-helpline": {
    label: "M-Tag Helpline",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "How to reach the official helpline and avoid fake numbers.",
  },
  "/m-tag-recharge": {
    label: "M-Tag Recharge",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "Balance, recharge options and what to do if a tag stops working.",
  },
  "/deadline-enforcement": {
    label: "M-Tag Enforcement Status",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "The deadline has passed. What enforcement means now.",
  },
  "/news-updates": {
    label: "News & Updates",
    group: "mtag",
    parent: "/what-is-m-tag",
    blurb: "Dated timeline of M-Tag and e-challan news.",
  },

  // Blog
  "/blog": { label: "Blog", group: "blog", blurb: "Short how-to guides." },

  // Site pages
  "/about": { label: "About Us", group: "site" },
  "/contact": { label: "Contact", group: "site" },
  "/privacy-policy": { label: "Privacy Policy", group: "site" },
  "/disclaimer": { label: "Disclaimer", group: "site" },
  "/terms": { label: "Terms of Use", group: "site" },
};

export const NAV = [
  { href: "/", label: "Home" },
  {
    href: "/e-challan-check",
    label: "E-Challan Check",
    children: [
      "/e-challan-check",
      "/bike-challan-check",
      "/car-challan-check",
      "/punjab-e-challan-check",
      "/islamabad-e-challan-check",
      "/ai-camera-challan",
      "/motorway-challan-check",
      "/challan-fines-list",
    ],
  },
  {
    href: "/what-is-m-tag",
    label: "M-Tag",
    children: [
      "/what-is-m-tag",
      "/m-tag-registration",
      "/mtag-requirements",
      "/m-tag-centers",
      "/m-tag-helpline",
      "/m-tag-recharge",
      "/deadline-enforcement",
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function routeLabel(path) {
  return ROUTES[path]?.label ?? path;
}

// Home > parent > page
export function breadcrumbTrail(path, currentLabel) {
  const trail = [{ href: "/", label: "Home" }];
  const parent = ROUTES[path]?.parent ?? (path.startsWith("/blog/") ? "/blog" : null);
  if (parent) trail.push({ href: parent, label: routeLabel(parent) });
  if (path !== "/") trail.push({ href: path, label: currentLabel ?? routeLabel(path) });
  return trail;
}

export function pathsInGroup(group) {
  return Object.keys(ROUTES).filter((p) => ROUTES[p].group === group);
}

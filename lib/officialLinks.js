// ONE place for every official government link and helpline used on the site.
//
// `href: null` means the link is NOT yet verified. The site shows a disabled
// "link being verified" button instead of guessing. Fill in the URL after you
// have opened it yourself and confirmed it is the real government site.
//
// Verification notes (checked 8 Dec 2026):
// - echallan.psca.gop.pk: reported as the PSCA e-challan portal by Dawn (2018) and
//   ARY News; search by vehicle number + CNIC. One ARY article spells it ".gob.pk",
//   which is a typo/lookalike. Use ".gop.pk" only.
// - islamabadpolice.gov.pk: Islamabad Capital Police site (reported by Tribune).
//   A third-party blog mentions a checker at ict.islamabadpolice.gov.pk:8081. NOT
//   verified, so it is left out below.
// - ePay Punjab iOS app id1465068821: confirmed on the App Store.

export const OFFICIAL_LINKS = {
  pscaEchallan: {
    label: "PSCA E-Challan Portal (Punjab)",
    href: "https://echallan.psca.gop.pk/",
    note: "Search by vehicle number and CNIC. Also used for challan review requests.",
  },
  psca: {
    label: "Punjab Safe Cities Authority",
    href: "https://psca.gop.pk/",
    note: "Main PSCA website.",
  },
  punjabPolice: {
    label: "Punjab Police",
    href: "https://punjabpolice.gov.pk/",
    note: "Punjab Police and traffic updates.",
  },
  islamabadPolice: {
    label: "Islamabad Capital Police (ITP)",
    href: "https://islamabadpolice.gov.pk/",
    note: "Find the e-challan / traffic section on the site.",
  },
  // TODO(owner): verify the direct ITP e-challan checker URL and put it here.
  islamabadEchallan: {
    label: "ITP E-Challan Checker",
    href: null,
    note: "Direct checker link being verified.",
  },
  epayPunjabIos: {
    label: "ePay Punjab (App Store)",
    href: "https://apps.apple.com/app/id1465068821",
    note: "Generate a PSID and pay Punjab challans.",
  },
  // TODO(owner): verify the ePay Punjab Google Play link (package id) and add it.
  epayPunjabAndroid: {
    label: "ePay Punjab (Google Play)",
    href: null,
    note: "Play Store link being verified.",
  },
  epayPunjabInfo: {
    label: "PITB: Challan payment via e-Pay Punjab",
    href: "https://pitb.gov.pk/node/7252",
    note: "Government (PITB) explanation of PSID payments.",
  },
  // TODO(owner): verify the NHMP website (expected: https://nhmp.gov.pk/) and its
  // e-challan page before filling this in.
  nhmp: {
    label: "National Highways & Motorway Police (NHMP)",
    href: null,
    note: "Official site link being verified.",
  },
  // TODO(owner): verify the ICT Excise & Taxation website / M-Tag page.
  ictExcise: {
    label: "ICT Excise & Taxation (M-Tag)",
    href: null,
    note: "Official M-Tag page being verified.",
  },
};

// Helplines. `number: null` = not verified yet; pages then tell users to confirm
// the number on the official site instead of printing a guess.
export const HELPLINES = {
  // TODO(owner): verify. NHMP motorway helpline is widely published as 130.
  motorway: { label: "Motorway Police helpline", number: null },
  // TODO(owner): add the verified ICT Excise M-Tag helpline and WhatsApp number.
  mtag: { label: "M-Tag / ICT Excise helpline", number: null },
  mtagWhatsapp: { label: "M-Tag WhatsApp (official)", number: null },
  // TODO(owner): verify the ITP helpline number.
  itp: { label: "Islamabad Traffic Police helpline", number: null },
  emergency: { label: "Police emergency", number: "15" },
};

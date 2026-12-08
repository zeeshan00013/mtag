/*
  Primary keyword: e challan check rawalpindi
  Secondary: rawalpindi e challan, rawalpindi safe city challan, ctp rawalpindi challan,
             e challan check by vehicle number near islamabad, pindi challan check
  TODO(owner): add verified CTP Rawalpindi office address/phone.
*/
const page = {
  slug: "rawalpindi",
  path: "/e-challan-check/rawalpindi",
  challan: true,
  breadcrumb: "Rawalpindi",
  title: "E-Challan Check Rawalpindi: Safe City Challans Online",
  description:
    "E-challan check Rawalpindi: Safe City camera challans since Nov 2025, how to check by vehicle number, and why twin-city drivers must check two portals.",
  h1: "E-Challan Check Rawalpindi: Safe City Challans Online",
  image: { src: "/images/rawalpindi-e-challan-check.webp", alt: "E-challan check Rawalpindi Safe City camera challan" },
  portals: ["pscaEchallan", "islamabadPolice"],
  intro: `**Quick answer:** For an e-challan check, Rawalpindi drivers should use the **PSCA portal** (echallan.psca.gop.pk) with your vehicle number and the owner's CNIC. Rawalpindi's automatic e-challan system through Safe City cameras went live in **November 2025**. Because many Pindi residents also drive in Islamabad, you should check the **Islamabad Traffic Police** site too.

Rawalpindi is new to camera challans, so many drivers don't yet know they've been fined. Here's what changed and how to stay clear.

{{portalButtons}}`,
  sections: [
    {
      title: "Rawalpindi's e-challan rollout",
      body: `- **November 2025:** City Traffic Police Rawalpindi started issuing e-challans through Safe City cameras ([Dawn](https://www.dawn.com/news/1957570); [APP](https://www.app.com.pk/?p=1114936)). Over 600 e-challans were issued in the first few days.
- **Late 2025:** officials said Safe City coverage would extend to all tehsils of Rawalpindi district.
- **July 2026:** the PSCA automatic e-challan system was extended to **14 new locations** in Rawalpindi ([Express Tribune](https://tribune.com.pk/story/2620993/rawalpindi-extends-e-challan-coverage-1)).

So even if you had no challans last year, it's worth checking now.`,
    },
    {
      title: "E-challan check Rawalpindi: step by step",
      body: `1. Open [echallan.psca.gop.pk](https://echallan.psca.gop.pk/). Rawalpindi is in Punjab, so it uses the PSCA system.
2. Enter your vehicle number, e.g. RIR-1234 or similar.
3. Enter the registered owner's CNIC and search.
4. Open each challan to see the camera photo and location.

{{vehicleHelper}}`,
    },
    {
      title: "Twin-city drivers: check both portals",
      body: `Rawalpindi and Islamabad are one city in daily life, but two systems for challans:

| You drove in... | Challan comes from | Check on |
|---|---|---|
| Rawalpindi (Murree Road, Saddar, Committee Chowk etc.) | Punjab / PSCA | [PSCA portal](https://echallan.psca.gop.pk/) |
| Islamabad (Faizabad onwards into ICT, Expressway, sectors) | Islamabad Traffic Police / Safe City Islamabad | [Islamabad Police](https://islamabadpolice.gov.pk/) |

A daily commute from Pindi to Islamabad can easily cross both. See our [Islamabad e-challan check](/islamabad-e-challan-check) guide for the ICT side.`,
    },
    {
      title: "M-Tag for Rawalpindi riders entering Islamabad",
      body: `If you ride a motorcycle from Rawalpindi into Islamabad, you also need an **M-Tag** on your bike. Islamabad's enforcement started after the deadline passed in early 2026. Read [M-Tag enforcement status](/deadline-enforcement), [M-Tag registration](/m-tag-registration) and the [M-Tag centers](/m-tag-centers) near Rawalpindi.`,
    },
    {
      title: "Common Rawalpindi challans and tips",
      body: `- **Helmet:** the most common bike challan. Cameras catch riders without a helmet at junctions.
- **Signal jumping** on Murree Road and around the Metro Bus corridor.
- **Wrong-way riding** on service roads to avoid U-turns.
- **Unclear or non-standard number plates:** these cause camera misreads and warden stops.

For warden challans, licences and general traffic matters, contact **City Traffic Police Rawalpindi** (headed by the CTO). Get the current office contact details from the [Punjab Police website](https://punjabpolice.gov.pk/).`,
    },
  ],
  faqs: [
    { q: "Has e-challan started in Rawalpindi?", a: "Yes. Rawalpindi's e-challan system through Safe City cameras went live in November 2025, and coverage was extended to 14 more locations in July 2026. Challans appear on the PSCA portal like other Punjab cities." },
    { q: "How do I check my challan in Rawalpindi?", a: "Use echallan.psca.gop.pk, enter your vehicle number and the owner's CNIC, and search. Open each challan to view the photo and fine. Rawalpindi does not have a separate challan website." },
    { q: "I live in Rawalpindi but work in Islamabad. Where should I check?", a: "Check both. Challans from Rawalpindi cameras appear on the Punjab PSCA portal, while challans from Islamabad appear on the Islamabad Police website. One commute can produce challans in both systems." },
    { q: "Can I check e-challan by vehicle number near Islamabad?", a: "Yes, from your phone, anywhere. For Punjab-registered vehicles or challans in Rawalpindi, use the PSCA portal. For challans inside Islamabad, use the Islamabad Traffic Police website. No office visit is needed just to check." },
    { q: "Do Rawalpindi bikes need an M-Tag?", a: "Motorcycles entering Islamabad need an M-Tag under ICT's enforcement rules. If your Rawalpindi bike only stays in Rawalpindi, the Islamabad M-Tag rule doesn't apply there, but most riders cross into Islamabad at some point." },
    { q: "What are the most common e-challans in Rawalpindi?", a: "Reports from the launch highlight helmet violations, wrong-side driving, signal jumping and illegal or unclear number plates. Riders are the most affected group, so wear a helmet and use proper U-turns." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Dawn: 600+ e-challans issued in Rawalpindi", href: "https://www.dawn.com/news/1957570" },
    { label: "Express Tribune: Rawalpindi extends e-challan coverage", href: "https://tribune.com.pk/story/2620993/rawalpindi-extends-e-challan-coverage-1" },
  ],
  related: ["/e-challan-check", "/islamabad-e-challan-check", "/m-tag-centers", "/bike-challan-check", "/deadline-enforcement"],
};

export default page;

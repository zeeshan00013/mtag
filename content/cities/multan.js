/*
  Primary keyword: e challan check online multan
  Secondary: multan e challan, multan safe city, multan traffic challan, e challan multan entry points
  TODO(owner): add verified CTO Multan office address/phone; confirm city-wide e-challan status.
*/
const page = {
  slug: "multan",
  path: "/e-challan-check/multan",
  challan: true,
  breadcrumb: "Multan",
  title: "E-Challan Check Online Multan: Safe City & Traffic Fines",
  description:
    "E-challan check online Multan: how Multan's Safe City and entry-point camera challans work, how to check by vehicle number, and local road tips.",
  h1: "E-Challan Check Online Multan: Safe City & Entry Points",
  image: { src: "/images/multan-e-challan-check.webp", alt: "E-challan check online Multan traffic camera challan" },
  portals: ["pscaEchallan", "punjabPolice"],
  intro: `**Quick answer:** For an **e-challan check online, Multan** drivers should use the Punjab PSCA portal (echallan.psca.gop.pk) with your vehicle number and the owner's CNIC. Multan's e-challan system started at the city's **entry and exit points** and is being extended citywide through the Safe City project.

Multan is still in the rollout phase, so coverage is changing. Here's what's confirmed, how to check, and what to watch on Multan's roads.

{{portalButtons}}`,
  sections: [
    {
      title: "Multan's e-challan status",
      body: `- **Safe City Multan:** the project was launched in late 2024, with **250+ high-resolution cameras** planned across key locations ([Express Tribune, Dec 2024](https://tribune.com.pk/story/2517386/safe-city-project-launched-in-multan)).
- **Entry/exit point trial:** Multan Traffic Police started e-challans on a trial basis at the city's major **entry and exit points**, with thousands of challans reported in the trial phase. The next stage is citywide coverage for violations like one-way driving, no helmet and no seat belt.
- **Nearby:** Lodhran district's Safe City and e-challan system went live in May 2026 ([CW Pakistan](https://cwpakistan.com/lodhran-becomes-latest-punjab-district-to-go-live-with-safe-city-surveillance-and-e-challan-system/)), so trips around the Multan region are increasingly camera-covered.

> Coverage in Multan is expanding. If you're unsure whether a road is covered, assume it is.`,
    },
    {
      title: "E-challan check online Multan: step by step",
      body: `1. Open [echallan.psca.gop.pk](https://echallan.psca.gop.pk/).
2. Enter your vehicle number. Multan registrations commonly start with **M**, e.g. MNA, MNB.
3. Enter the owner's CNIC and search.
4. Open any challan to check the photo, place and fine.

{{vehicleHelper}}`,
    },
    {
      title: "Entry points: why they matter in Multan",
      body: `Multan is a crossroads city. Traffic comes in from the **M-4 motorway (towards Faisalabad)**, the **M-5 (towards Sukkur)**, and roads from Bahawalpur, Muzaffargarh and Khanewal. Starting enforcement at entry/exit points means:

- **Out-of-city drivers** passing through Multan can get e-challans too.
- Common entry-point violations are **no helmet**, **no seat belt**, **wrong-way** shortcuts and **overloaded** vehicles.
- Motorway stretches (M-4, M-5) are policed by **NHMP**, not the city. See [motorway challan check](/motorway-challan-check).`,
    },
    {
      title: "Inside the city: roads to watch",
      body: `Busy Multan roads such as **Bosan Road**, **Nishtar Road**, **Abdali Road** and the **Metro Bus corridor**, and junctions like **Chowk Kumharan**, see heavy mixed traffic of bikes, rickshaws and cars. As citywide cameras come online, expect signal, lane and helmet enforcement here first.

For warden challans, licences and traffic issues, contact **City Traffic Police Multan** (CTO). Get the current address and phone from the [Punjab Police website](https://punjabpolice.gov.pk/).`,
    },
  ],
  faqs: [
    { q: "Has e-challan started in Multan?", a: "Yes, in phases. Multan Traffic Police began e-challans on a trial basis at the city's main entry and exit points, and the Safe City project is extending camera coverage citywide. Check the PSCA portal for any challan on your vehicle." },
    { q: "How do I check e-challan online in Multan?", a: "Go to echallan.psca.gop.pk, enter your vehicle number and the registered owner's CNIC, and search. Multan challans appear on the same Punjab portal as other cities. It's free to check." },
    { q: "I was only passing through Multan. Can I still get a challan?", a: "Yes. Because Multan's enforcement began at entry and exit points, drivers passing through can be captured. Challans go to the registered owner of the vehicle, wherever they live." },
    { q: "Who handles challans on the M-4 and M-5 near Multan?", a: "Motorways are policed by the National Highways & Motorway Police (NHMP), not Multan city traffic police. Motorway challans are checked through NHMP's channels, not the PSCA portal." },
    { q: "What are the common violations at Multan's entry points?", a: "Reported focus areas include no helmet, no seat belt and one-way or wrong-way driving. Overloaded goods vehicles are also commonly stopped. Following these basics keeps you clear of most challans." },
    { q: "How many Safe City cameras does Multan have?", a: "The Safe City Multan project announced in late 2024 involved over 250 high-resolution cameras at key locations. Coverage is being expanded, so the number in use may grow over time." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Express Tribune: Safe City project launched in Multan", href: "https://tribune.com.pk/story/2517386/safe-city-project-launched-in-multan" },
  ],
  related: ["/e-challan-check", "/punjab-e-challan-check", "/motorway-challan-check", "/e-challan-check/faisalabad", "/challan-fines-list"],
};

export default page;

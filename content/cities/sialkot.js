/*
  Primary keyword: e challan check sialkot
  Secondary: sialkot e challan, sialkot traffic challan, sialkot safe city, m-11 motorway challan
  TODO(owner): confirm Sialkot's camera e-challan launch date/coverage and add the CTO Sialkot office details.
  NOTE: This city has the least confirmed public information. Review before publishing widely.
*/
const page = {
  slug: "sialkot",
  path: "/e-challan-check/sialkot",
  challan: true,
  breadcrumb: "Sialkot",
  title: "E-Challan Check Sialkot: How to Check Traffic Fines",
  description:
    "E-challan check Sialkot: check online by vehicle number on the PSCA portal, what's known about Sialkot's Smart Safe City, and M-11 motorway challans.",
  h1: "E-Challan Check Sialkot: Traffic Fines Online",
  image: { src: "/images/sialkot-e-challan-check.webp", alt: "E-challan check Sialkot traffic challan online" },
  portals: ["pscaEchallan", "punjabPolice"],
  intro: `**Quick answer:** For an **e-challan check, Sialkot** drivers should use the Punjab PSCA portal (echallan.psca.gop.pk) with your vehicle number and the registered owner's CNIC. Sialkot has been named among the cities where Punjab's **"Smart Safe City"** e-challan system operates.

Many Sialkot drivers also travel to Lahore on the **M-11 motorway**, and those challans work differently. This page covers both.

{{portalButtons}}`,
  sections: [
    {
      title: "Sialkot and the Smart Safe City system",
      body: `Punjab's e-challan system started in Lahore in 2018 and now runs under the "Smart Safe City" name in several cities. Sialkot was named alongside Sargodha, Jhang, Muzaffargarh and Multan in a 2025 report on the expansion ([ProPakistani, Aug 2025](https://propakistani.pk/2025/08/25/e-challan-launched-in-another-major-city-in-punjab/)). The same report said over 17.8 million e-challans had been issued province-wide.

We have not found an official launch date or camera count specific to Sialkot. Check the portal for your vehicle regularly rather than assuming you're not covered.`,
    },
    {
      title: "E-challan check Sialkot: step by step",
      body: `1. Open [echallan.psca.gop.pk](https://echallan.psca.gop.pk/).
2. Enter your vehicle number exactly as registered.
3. Enter the registered owner's CNIC and search.
4. Open each challan for the photo, date, location and fine.

{{vehicleHelper}}

The same search also shows challans from Lahore, Gujranwala and other Punjab cities, useful because many Sialkot drivers regularly travel along this belt.`,
    },
    {
      title: "Sialkot–Lahore motorway (M-11) challans",
      body: `The **M-11** links Sialkot with Lahore and is used heavily by business travellers and goods traffic. Motorway challans are issued by the **National Highways & Motorway Police (NHMP)**, not by Sialkot city traffic police or PSCA. That means:

- A motorway speeding challan **won't appear** on the PSCA portal.
- Use NHMP's official channels; see our [motorway challan check](/motorway-challan-check) guide.
- The M-11 uses **M-Tag** for tolls. Keep balance topped up; see [M-Tag recharge](/m-tag-recharge).`,
    },
    {
      title: "Tips for Sialkot drivers and riders",
      body: `- **Industrial traffic:** Sialkot's export industries (sports goods, surgical instruments, leather) put many delivery vans and loaders on the road. Overloading and lane violations attract warden challans.
- **Commuters on bikes** to industrial areas: wear a helmet every day, even for short rides.
- **Number plates:** standard, clean and readable plates avoid camera misreads.
- **Selling a vehicle?** Do a challan check with the buyer before handing over, and complete the transfer quickly so future challans don't come to you.

For warden challans, licences and traffic issues, contact **City Traffic Police Sialkot**. Get current contact details from the [Punjab Police website](https://punjabpolice.gov.pk/).`,
    },
  ],
  faqs: [
    { q: "How do I check my e-challan in Sialkot?", a: "Open the PSCA e-challan portal at echallan.psca.gop.pk, enter your vehicle number and the owner's CNIC, and search. Sialkot uses the same Punjab portal as other cities, so challans from anywhere in Punjab's system appear together." },
    { q: "Does Sialkot have Safe City cameras?", a: "Sialkot has been named among the cities operating under Punjab's Smart Safe City e-challan system. We haven't found an official camera count or launch date for Sialkot specifically, so check the portal regularly." },
    { q: "Will my M-11 motorway challan show on the PSCA portal?", a: "No. The Sialkot–Lahore motorway is policed by the National Highways & Motorway Police. Motorway challans are handled through NHMP's own channels, separate from Punjab's city e-challan portal." },
    { q: "Is there a separate Sialkot e-challan website?", a: "No. Use the official PSCA portal for all Punjab Safe City challans. Be careful of websites with 'Sialkot challan' in the name. They are not official and can't show real challan data." },
    { q: "How do I pay a Sialkot e-challan?", a: "Generate a PSID through the ePay Punjab app, then pay through a bank app, ATM, branch, JazzCash or Easypaisa. Keep the receipt until the portal shows the challan as paid." },
    { q: "What should I do if a Sialkot challan isn't my vehicle?", a: "Open the challan photo on the PSCA portal. If the vehicle is different, file a review request on the portal and upload proof such as your registration book and a photo of your actual vehicle and plate." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Punjab Police (official)", href: "https://punjabpolice.gov.pk/" },
  ],
  related: ["/e-challan-check", "/punjab-e-challan-check", "/motorway-challan-check", "/e-challan-check/lahore", "/car-challan-check"],
};

export default page;

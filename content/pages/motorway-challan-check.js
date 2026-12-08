/*
  Primary keyword: motorway e challan check
  Secondary: motorway challan check, nhmp challan check, motorway speed challan, m tag motorway challan
*/
const page = {
  path: "/motorway-challan-check",
  challan: true,
  title: "Motorway E-Challan Check: NHMP Speeding & Lane Fines",
  description:
    "Motorway e-challan check guide: how NHMP speeding and lane challans work, how to check and pay them, and how M-Tag links to motorway tolls.",
  h1: "Motorway E-Challan Check (NHMP)",
  image: {
    src: "/images/motorway-e-challan-check-nhmp.webp",
    alt: "Motorway e-challan check for NHMP speeding challans",
  },
  portals: ["nhmp"],
  intro: `**Quick answer:** Motorway challans are issued by the **National Highways & Motorway Police (NHMP)**, not by Punjab's PSCA or Islamabad Traffic Police. So a **motorway e-challan check** has to go through NHMP's own channels. A Punjab or Islamabad portal search will not show it.

Most motorway challans are for **over-speeding**, **lane violations** and **seat belts**. This page explains how they work, where to check, and what to do when you get one.

{{portalButtons}}`,
  sections: [
    {
      title: "Motorway e-challan check: how to do it",
      body: `1. **Look at the challan slip.** If an NHMP officer stopped you, the slip shows the amount and how to pay.
2. **Check NHMP's official website or helpline** for any online status or verification service. We are verifying the exact online link; it will appear in the button above once confirmed.
3. **Use only official channels.** Many websites claim to check motorway challans but are not connected to NHMP.

> Motorway police helpline: we are confirming the official number before publishing it here. Check the NHMP website for the current helpline.`,
    },
    {
      title: "Why motorway challans are different",
      body: `| | City e-challan (Punjab / ICT) | Motorway challan (NHMP) |
|---|---|---|
| Issued by | PSCA / Islamabad Traffic Police | National Highways & Motorway Police |
| Where | City roads, signals | Motorways (M-1, M-2 etc.) and national highways |
| Usually caught by | Fixed AI cameras | Speed guns and on-road patrols |
| Check on | PSCA or ITP portal | NHMP channels |

This is why people sometimes say "the portal shows no challan" even though they got stopped on the motorway. They are checking the wrong system.`,
    },
    {
      title: "Most common motorway violations",
      body: `- **Over-speeding:** speed limits differ for cars, buses and trucks, and for different motorways. Follow the posted signs.
- **Lane discipline:** using the fast lane for cruising, or heavy vehicles in the wrong lane.
- **Seat belts** for the driver and front passenger.
- **Mobile phone use** while driving.
- **Unsafe vehicle condition:** worn tyres, broken lights or overloading.

Motorcycles are generally **not allowed on motorways** in Pakistan, so most motorway challans are for cars, vans, buses and trucks.`,
    },
    {
      title: "M-Tag and motorway tolls",
      body: `On motorways, the **M-Tag** sticker is used for electronic toll collection. Your toll is deducted from your M-Tag balance as you pass the toll plaza. Driving through the M-Tag lane with **low or no balance** can lead to penalties or delays, so keep it topped up. See [M-Tag recharge](/m-tag-recharge) for how balance and top-ups work.

The M-Tag you get for **Islamabad entry** is explained on [what is M-Tag](/what-is-m-tag).`,
    },
  ],
  faqs: [
    { q: "How do I check a motorway e-challan?", a: "Motorway challans come from NHMP, not from the Punjab or Islamabad e-challan portals. Check the challan slip for payment details and use NHMP's official website or helpline. Avoid third-party sites that claim to check motorway challans for a fee." },
    { q: "Will my motorway challan show on the PSCA portal?", a: "Normally no. The PSCA portal shows challans from Punjab Safe City and traffic cameras. Motorway challans are issued by the National Highways & Motorway Police and are handled through their own system." },
    { q: "What is the most common motorway challan?", a: "Over-speeding is the most common, followed by lane violations and seat belt violations. Speed limits vary by vehicle type and motorway, so always follow the posted signs rather than assuming one limit." },
    { q: "Can motorcycles drive on the motorway?", a: "Motorcycles are generally not permitted on Pakistan's motorways for safety reasons. Riders should use national highways and city roads, where city and provincial traffic rules and e-challans apply." },
    { q: "What happens if my M-Tag has no balance at the toll plaza?", a: "Passing through an M-Tag lane without enough balance can lead to a penalty or delay at the plaza. Keep your M-Tag balance topped up before long trips. Check our M-Tag recharge guide for the usual options." },
    { q: "Is 'motorway challan check online' available for all motorways?", a: "Availability depends on NHMP's current online services. We're verifying the official online link and will add it to the button on this page once confirmed. Until then, rely on your challan slip and NHMP's official channels." },
  ],
  related: ["/e-challan-check", "/car-challan-check", "/m-tag-recharge", "/challan-fines-list", "/what-is-m-tag"],
};

export default page;

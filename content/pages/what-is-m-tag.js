/*
  Primary keyword: what is m tag
  Secondary: m tag, mtag, m tag sticker, m-tag islamabad, how does m tag work, m tag for bike
*/
const page = {
  path: "/what-is-m-tag",
  title: "What is M-Tag? RFID Sticker for Islamabad & Motorways",
  description:
    "What is M-Tag? A simple guide to the RFID M-Tag sticker: how it works, who needs one in Islamabad, motorway tolls, the bike rule and enforcement in 2026.",
  h1: "What is M-Tag? A Simple Guide for Bike and Car Owners",
  image: { src: "/images/what-is-m-tag-rfid-sticker.webp", alt: "What is M-Tag RFID sticker for vehicles in Islamabad" },
  portals: ["ictExcise"],
  intro: `**Quick answer:** What is M-Tag? It's a small **RFID sticker** fixed on your vehicle. Readers at Islamabad's entry points and motorway toll plazas scan it automatically to identify the vehicle. In Islamabad, M-Tags are now **required for vehicles entering the city**, and since early 2026 that **includes motorcycles**.

This page explains what the M-Tag does, who needs one, and how it differs for motorway tolls and Islamabad entry, in plain words.`,
  sections: [
    {
      title: "What is M-Tag and how does it work?",
      body: `- The **M-Tag sticker** contains a tiny RFID chip linked to your vehicle's registration and owner details.
- **RFID readers** at checkpoints and toll plazas read the chip from a short distance, with no need to stop and show papers.
- The system records that your registered vehicle passed that point.
- On **motorways**, the same idea is used for **electronic toll**: the toll is deducted from your M-Tag balance.

Think of it like a digital ID card for your vehicle. It doesn't track you by GPS; it is read when you pass a reader.`,
    },
    {
      title: "Who needs an M-Tag?",
      body: `| Vehicle | Islamabad entry | Motorway toll |
|---|---|---|
| Car / jeep / van | Required | Used for electronic toll |
| Motorcycle | **Required since early 2026** | Bikes generally not allowed on motorways |
| Commercial / goods vehicles | Required | Used for electronic toll |

Islamabad made M-Tags mandatory for entry first for cars, then extended it to **motorcycles**. Motorcycle tagging began on **20 February 2026** ([ARY News](https://arynews.tv/m-tag-to-be-issued-for-motorcycles-in-islamabad-from-february-20)).`,
    },
    {
      title: "Why Islamabad introduced M-Tags",
      body: `Officials have said the tags strengthen **vehicle traceability** and support law enforcement, for example by flagging stolen vehicles or vehicles without valid registration entering the capital ([Express Tribune](https://tribune.com.pk/story/2595292/bike-m-tag-policy-draws-public-ire)).

There's a practical benefit for owners too. Dawn reported that FWO would introduce **free anti-theft M-Tag chips** for bikes, and that a stolen tag can be **blocked through the helpline**, with a replacement installed free ([Dawn](https://www.dawn.com/news/1981065)).

The policy also drew **public criticism**, mainly about short deadlines, cost and long queues at centres during the rush.`,
    },
    {
      title: "Current status: enforcement is in effect",
      body: `The original deadline for motorcycles was **28 February 2026**; Dawn later reported it was extended to **5 March 2026**. That deadline has **passed**. Enforcement is in effect: per the Excise Directorate's reporting, motorcycles without an M-Tag are not permitted to ride in Islamabad and may be taken into custody.

If you still don't have one, register as soon as possible. Our [M-Tag enforcement status](/deadline-enforcement) page explains what this means day to day.`,
    },
    {
      title: "Next steps",
      body: `- [M-Tag registration](/m-tag-registration): step by step, online and offline
- [M-Tag requirements](/mtag-requirements): the documents checklist
- [M-Tag centers](/m-tag-centers): locations and a map
- [M-Tag recharge](/m-tag-recharge): balance for motorway tolls
- Also driving in Punjab? Do an [online challan check](/e-challan-check) once a month.`,
    },
  ],
  faqs: [
    { q: "What is M-Tag in simple words?", a: "M-Tag is an RFID sticker on your vehicle that acts like a digital ID. Readers at Islamabad entry points and motorway toll plazas scan it automatically, so the system knows your registered vehicle has passed, without stopping you to check papers." },
    { q: "Is M-Tag compulsory for bikes in Islamabad?", a: "Yes. Motorcycle M-Tag issuance began on 20 February 2026, and after the deadline passed, enforcement started. Motorcycles without an M-Tag are not permitted in Islamabad and may be taken into custody, according to the Excise Directorate." },
    { q: "Where is the M-Tag sticker placed?", a: "On cars, it is usually fixed on the inside of the front windscreen. On motorcycles, staff at the centre fix it in a position where readers can scan it, typically on the front. Don't move or peel it yourself, as that can damage the chip." },
    { q: "Does M-Tag track my location?", a: "M-Tag is not a GPS tracker. The chip is only read when your vehicle passes an RFID reader, such as a city entry point or toll plaza. It records that your vehicle passed that point." },
    { q: "Is the Islamabad M-Tag the same as the motorway M-Tag?", a: "Both use the M-Tag RFID sticker. On motorways it is used to pay tolls from a balance. For Islamabad, it is used to identify vehicles entering the city. Ask at the centre whether your tag needs a balance for your use." },
    { q: "What happens if my M-Tag is stolen?", a: "Dawn reported that a stolen M-Tag can be reported to the helpline so it is blocked immediately, and a replacement is installed free. Report quickly so nobody misuses your tag." },
    { q: "Is 'mtag' the same as 'M-Tag'?", a: "Yes. 'mtag', 'm tag' and 'M-Tag' are different spellings of the same RFID vehicle tag. We use 'M-Tag' on this site." },
  ],
  sources: [
    { label: "ARY News: M-Tag for motorcycles from 20 February", href: "https://arynews.tv/m-tag-to-be-issued-for-motorcycles-in-islamabad-from-february-20" },
    { label: "Dawn: FWO to introduce free anti-theft M-Tag chips for bikes", href: "https://www.dawn.com/news/1981065" },
    { label: "Express Tribune: Islamabad sets February 28 deadline for motorcycle M-Tags", href: "https://tribune.com.pk/story/2594278/islamabad-sets-february-28-deadline-for-motorcycle-m-tags" },
  ],
  related: ["/m-tag-registration", "/mtag-requirements", "/m-tag-centers", "/deadline-enforcement", "/m-tag-recharge"],
};

export default page;

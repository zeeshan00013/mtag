/*
  Primary keyword: m tag registration
  Secondary: mtag registration islamabad, m tag registration online, m tag registration fee,
             how to get m tag, m tag registration rawalpindi, m tag registration near me
  TODO(owner): verify the current M-Tag fee and whether an online application exists, then update.
*/
const page = {
  path: "/m-tag-registration",
  title: "M-Tag Registration Islamabad 2026: Steps, Fee, Documents",
  description:
    "M-Tag registration in Islamabad step by step: documents, fee, online vs centre process, Rawalpindi riders, and how to avoid rejection. Updated 2026.",
  h1: "M-Tag Registration in Islamabad: Step-by-Step Guide",
  image: { src: "/images/m-tag-registration-islamabad.webp", alt: "M-Tag registration Islamabad steps at an Excise centre" },
  portals: ["ictExcise"],
  intro: `**Quick answer:** For **M-Tag registration**, take your **original CNIC** and **vehicle registration document** to an ICT Excise M-Tag centre. Staff verify your documents and vehicle, then fix the RFID sticker and activate it. It usually takes one visit. Bring the vehicle with you.

The deadline for motorcycles has passed and **enforcement is in effect**, so if you ride into Islamabad without an M-Tag, register now. Below is the full process, what it costs, and how to avoid being sent back.`,
  howTo: {
    name: "How to get M-Tag registration in Islamabad",
    steps: [
      { name: "Prepare your documents", text: "Original CNIC of the owner, the vehicle registration book or smart card, and a photocopy of each. See the full [M-Tag requirements](/mtag-requirements) checklist." },
      { name: "Go to an M-Tag centre with your vehicle", text: "Pick the nearest centre from our [M-Tag centers](/m-tag-centers) list and confirm it's open. Morning visits on weekdays are usually less crowded." },
      { name: "Document verification", text: "Staff check that the CNIC matches the registration record and that engine and chassis numbers match the papers." },
      { name: "Vehicle check and sticker fixing", text: "Your vehicle is inspected and the M-Tag RFID sticker is fixed in the correct position. Don't try to move it later." },
      { name: "Activation and confirmation", text: "The tag is linked to your vehicle in the system. Keep any slip or SMS you receive as proof of registration." },
    ],
  },
  sections: [
    {
      title: "M-Tag registration step by step",
      body: `{{steps}}

> **Owner not available?** Registration is linked to the registered owner. If the vehicle is in someone else's name, ask at the centre what authorisation they accept. Requirements can differ, so confirm before you go.`,
    },
    {
      title: "M-Tag registration fee",
      body: `We couldn't confirm a single official fee for the 2026 motorcycle M-Tag. Reports differ, with some saying the tag is free and others mentioning a small charge or a minimum initial balance for motorway use. Dawn reported that FWO would provide **free anti-theft M-Tag chips** for bikes ([Dawn](https://www.dawn.com/news/1981065)).

**What to do:** ask at the centre before paying, and only pay at the official counter against a receipt. Never pay an agent or "facilitator" outside the centre.`,
    },
    {
      title: "Is M-Tag registration online?",
      body: `People often search for **M-Tag registration online**, but the motorcycle M-Tag requires the **sticker to be physically fixed** on your vehicle, so at least one visit to a centre is needed. Some information, slot or status services may be available online through official channels. We'll add the official link to this page once verified.

**Be careful:** websites or WhatsApp numbers that promise "M-Tag at home" for a fee are not official unless announced by ICT Excise.`,
    },
    {
      title: "M-Tag registration for Rawalpindi riders",
      body: `If you live in Rawalpindi and ride into Islamabad, you need an M-Tag even though your bike is registered in Punjab. The process is the same: bring your CNIC and Punjab registration documents to an Islamabad centre. Centres closest to the Rawalpindi side, near the main entry routes, are usually the most convenient. See [M-Tag centers](/m-tag-centers).

While you're at it, also check for Punjab camera challans with our [Rawalpindi e-challan check](/e-challan-check/rawalpindi) guide.`,
    },
    {
      title: "Common mistakes that get you sent back",
      body: `- **Photocopy instead of the original CNIC:** bring the original.
- **Vehicle not transferred** to your name: the registration must match the CNIC.
- **Engine/chassis number mismatch** with the papers, often after engine replacement. Update the record at Excise first.
- **Fancy or missing number plate:** fit a proper plate before visiting.
- **Not bringing the vehicle:** the tag has to be fixed on it.

Once registered, you're good to go. The [what is M-Tag](/what-is-m-tag) page explains what happens at readers, and the [M-Tag helpline](/m-tag-helpline) page explains how to get help safely.`,
    },
  ],
  faqs: [
    { q: "How do I get M-Tag registration in Islamabad?", a: "Visit an ICT Excise M-Tag centre with your vehicle, original CNIC and vehicle registration document. Staff verify your papers and vehicle, fix the RFID sticker and activate it. In most cases it is done in a single visit." },
    { q: "What is the M-Tag registration fee?", a: "Reports differ, and we couldn't confirm a single official fee. Some say the motorcycle tag is free, and Dawn reported FWO would provide free anti-theft chips for bikes. Ask at the centre and pay only at the official counter against a receipt." },
    { q: "Can I do M-Tag registration online?", a: "Not fully. The sticker must be physically fixed on your vehicle, so you need to visit a centre. Be wary of anyone offering home M-Tag service for a fee unless ICT Excise has officially announced it." },
    { q: "Do Rawalpindi bikes need M-Tag registration?", a: "Yes, if you ride into Islamabad. The rule applies to motorcycles entering the capital, regardless of where they are registered. Rawalpindi riders register at Islamabad centres with their Punjab registration documents and CNIC." },
    { q: "How long does M-Tag registration take?", a: "When documents are in order, the process itself is quick, usually one visit. Waiting time depends on the queue. Early weekday mornings are generally quieter than evenings and weekends." },
    { q: "Can someone else register my bike for M-Tag?", a: "Registration is linked to the registered owner's CNIC. If you can't go yourself, ask the centre what authorisation they accept before sending someone, as rules can vary." },
    { q: "What if my bike isn't transferred to my name?", a: "The registration must match the CNIC presented. Complete the transfer at Excise first. Otherwise, the registered owner must be involved in the M-Tag application." },
  ],
  sources: [
    { label: "Dawn: FWO free anti-theft M-Tag chips for bikes", href: "https://www.dawn.com/news/1981065" },
    { label: "ARY News: M-Tag issuance for motorcycles from February 20", href: "https://arynews.tv/m-tag-to-be-issued-for-motorcycles-in-islamabad-from-february-20" },
  ],
  related: ["/mtag-requirements", "/m-tag-centers", "/what-is-m-tag", "/deadline-enforcement", "/blog/how-to-get-m-tag-in-islamabad"],
};

export default page;

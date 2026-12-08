/*
  Primary keyword: m tag centers
  Secondary: mtag centre near me, m tag office islamabad, m tag registration near me,
             m tag center rawalpindi, m tag centre timings
*/
const page = {
  path: "/m-tag-centers",
  title: "M-Tag Centers Islamabad & Rawalpindi: Locations, Map",
  description:
    "M-Tag centers in Islamabad near you: map, reported locations, timings, the best time to visit and what to bring. Confirm before visiting.",
  h1: "M-Tag Centers in Islamabad & Rawalpindi (Near Me)",
  breadcrumb: "M-Tag Centers",
  image: { src: "/images/m-tag-centers-islamabad-rawalpindi.webp", alt: "M-Tag centers Islamabad and Rawalpindi locations map" },
  map: { query: "M-Tag registration centre Islamabad", title: "Map of M-Tag centres in Islamabad" },
  intro: `**Quick answer:** M-Tag centers are run by the ICT Excise & Taxation Department in Islamabad. At the start of the drive there were **13 designated points** across the city. Use the map below to find the **M-Tag centre near you**, and **confirm it's open** before you go, because temporary booths from the deadline rush may have closed.

Rawalpindi riders register at Islamabad centres; there is no separate Rawalpindi M-Tag system.`,
  sections: [
    {
      title: "M-Tag centers near me (map)",
      body: `{{map}}

Search results on the map come from Google Maps and can be out of date. Check recent reviews and call ahead if a number is listed.`,
    },
    {
      title: "Reported M-Tag centre locations",
      body: `{{centers}}`,
    },
    {
      title: "M-Tag centre timings",
      body: `During the 2026 registration rush, centres ran **extended hours** and extra staff were deployed ([Daily Times](https://dailytimes.com.pk/1429689/more-staff-deployed-at-islamabad-m-tag-centres-as-over-120000-vehicles-registered/)). Now that the deadline has passed, timings may be back to normal office hours, and temporary booths at entry points may have closed.

**Before you go:**
- Confirm timings through the official ICT Excise channels or the [M-Tag helpline](/m-tag-helpline).
- Avoid Friday prayer time and the last hour before closing.
- Weekday mornings are usually the quietest.`,
    },
    {
      title: "For Rawalpindi riders",
      body: `There are no separate Rawalpindi M-Tag offices that we could confirm. Rawalpindi riders register at **Islamabad centres**, so pick one close to your entry route, e.g. the Expressway / Faizabad side or the GT Road side. Bring your Punjab registration documents and CNIC. Full steps: [M-Tag registration](/m-tag-registration).

Also check whether you've picked up any camera challans in Pindi with our [Rawalpindi e-challan check](/e-challan-check/rawalpindi).`,
    },
    {
      title: "What to bring and what to expect",
      body: `1. Original CNIC + photocopy
2. Original registration book/card + photocopy
3. The vehicle, with a proper number plate

At the centre: token/queue → document check → vehicle check → sticker fixed → activation. See the full [M-Tag requirements](/mtag-requirements) checklist so you're not sent back.`,
    },
    {
      title: "Tips to save time at the centre",
      body: `- **Photocopies:** make them before you arrive. Shops near busy centres charge more and have queues too.
- **One person, one vehicle:** if you're registering two bikes, bring both owners' documents, but expect two separate processes.
- **Charge your phone:** you may receive an SMS confirmation during activation.
- **Don't pay touts:** anyone outside the centre offering to "skip the line" for money is not official. Pay only at the counter, against a receipt.
- **Check your challans while you wait:** pending traffic challans are a separate matter, but the queue is a good time to do an [online challan check](/e-challan-check).`,
    },
  ],
  faqs: [
    { q: "Where is the M-Tag centre near me?", a: "Use the map on this page to find M-Tag centres around Islamabad. Because some temporary booths from the 2026 deadline rush may have closed, confirm the centre is open through official ICT Excise channels before travelling." },
    { q: "Where is the M-Tag office in Islamabad?", a: "M-Tag registration is handled by the ICT Excise & Taxation Department at designated centres; 13 points were set up at the start of the drive. Our list shows reported locations, but please confirm a centre's status before visiting." },
    { q: "Is there an M-Tag centre in Rawalpindi?", a: "We couldn't confirm any Rawalpindi-based M-Tag centre. Rawalpindi riders who enter Islamabad register at Islamabad centres, ideally one close to their usual entry route." },
    { q: "What are M-Tag centre timings?", a: "Centres ran extended hours during the 2026 rush. Now timings may be normal office hours, and some temporary booths may be closed. Confirm through official channels before visiting, and go early on a weekday if possible." },
    { q: "What is the best time to visit an M-Tag centre?", a: "Early weekday mornings are generally the least crowded. Avoid weekends, Friday prayer time and the last hour before closing. Bring all documents so you don't need a second trip." },
    { q: "Do I need an appointment for M-Tag?", a: "During the drive, most centres worked on a walk-in queue system. Check with the centre or official channels whether any appointment or token system is now in place." },
  ],
  sources: [
    { label: "Daily Times: more staff deployed at Islamabad M-Tag centres", href: "https://dailytimes.com.pk/1429689/more-staff-deployed-at-islamabad-m-tag-centres-as-over-120000-vehicles-registered/" },
    { label: "Dawn: M-Tag registration drive in Islamabad", href: "https://www.dawn.com/news/1976229" },
  ],
  related: ["/m-tag-registration", "/mtag-requirements", "/m-tag-helpline", "/what-is-m-tag", "/e-challan-check/rawalpindi"],
};

export default page;

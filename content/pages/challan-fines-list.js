/*
  Primary keyword: challan fines list
  Secondary: traffic fines punjab, bike challan fine, car challan fine, helmet fine punjab,
             signal violation fine, traffic challan rates 2026
*/
const page = {
  path: "/challan-fines-list",
  challan: true,
  title: "Traffic Challan Fines List 2026: Punjab & Islamabad",
  description:
    "Challan fines list for bikes, cars and rickshaws in Punjab and Islamabad under the 2025–26 rules, with sources. Always verify against your actual challan.",
  h1: "Traffic Challan Fines List (Punjab & Islamabad)",
  image: {
    src: "/images/traffic-challan-fines-list-punjab.webp",
    alt: "Traffic challan fines list for bike and car in Punjab",
  },
  intro: `**Quick answer:** Under Punjab's 2025 rule changes, a **motorcycle** pays about **Rs 2,000** for no helmet or a signal violation, a **car up to 2000cc** pays about **Rs 5,000** for a signal violation, and public service vehicles pay more. The exact amount on **your** challan is the one that counts.

This challan fines list collects only figures we could trace to a source. Where we couldn't confirm a figure, we say so instead of guessing.

> **Last checked:** 8 December 2026. Fines are revised often. Verify with the [PSCA portal](https://echallan.psca.gop.pk/), [Punjab Police](https://punjabpolice.gov.pk/) or [Islamabad Police](https://islamabadpolice.gov.pk/) before relying on any number.`,
  sections: [
    {
      title: "Punjab fines for motorcycles",
      body: `| Violation | Reported fine | Source |
|---|---|---|
| Riding without helmet | Rs 2,000 | Punjab Traffic Police fine schedule; multiple news reports |
| Signal violation | Rs 2,000 | [Daily Pakistan, Nov 2025](https://en.dailypakistan.com.pk/26-Nov-2025/punjab-bikers-car-drivers-to-face-up-to-rs15000-fine-for-traffic-signal-violations) |
| Wrong-way / one-way | Not yet verified | Check your challan |
| No number plate / fancy plate | Not yet verified | Check your challan |

Rickshaws (three-wheelers) were reported at **Rs 2,000** for no helmet (where it applies) and **Rs 3,000** for a signal violation.

See also: [bike challan check](/bike-challan-check).`,
    },
    {
      title: "Punjab fines for cars",
      body: `| Violation | Car up to 2000cc | Car above 2000cc | Source |
|---|---|---|---|
| Signal violation | Rs 5,000 | Rs 10,000 (one source) | [Daily Pakistan, Nov 2025](https://en.dailypakistan.com.pk/26-Nov-2025/punjab-bikers-car-drivers-to-face-up-to-rs15000-fine-for-traffic-signal-violations) |
| No seat belt | Not yet verified | Not yet verified | Check your challan |
| Mobile phone while driving | Not yet verified | Not yet verified | Check your challan |
| Over-speeding | Not yet verified | Not yet verified | Check your challan |

**Public service and transport vehicles:** reported at up to **Rs 15,000** for serious violations like signal violation, wrong-side or reckless driving.

See also: [car challan check](/car-challan-check).`,
    },
    {
      title: "Demerit points (Punjab)",
      body: `The 2025 amendments introduced **demerit points** on driving licences for repeat violations. News reports say a signal violation can add **4 points**. Collect too many and your licence can face suspension. The point values and limits are still being reported differently by different outlets, so treat these as indicative.

Background: [Express Tribune: Punjab's Motor Vehicle Ordinance fines and jail terms](https://tribune.com.pk/story/2581437/punjabs-motor-vehicle-ordinance-proposes-strict-fines-jail-terms-for-traffic-violation).`,
    },
    {
      title: "Islamabad (ITP) fines",
      body: `Islamabad has its own schedule under federal rules. What we could confirm from reports:

| Violation | What's reported | Source |
|---|---|---|
| No helmet (motorcycle) | Fine plus possible impoundment of the bike; ITP warned of Rs 5,000 in 2025 | [UrduPoint, 2025](https://www.urdupoint.com/en/pakistan/no-helmet-no-mercy-itp-warns-bikers-of-500-2053400.html) |
| One-way driving | FIRs registered in many 2026 cases | [Dawn, June 2026](https://www.dawn.com/news/2004448) |

For other Islamabad amounts, check the challan itself or the [Islamabad e-challan check](/islamabad-e-challan-check) page.`,
    },
    {
      title: "How to use this challan fines list",
      body: `- The **amount** printed on the e-challan is final for that challan, whatever any list says.
- The **due date** is on the challan. Pay before it.
- If you contest the challan through the review process, don't pay until you get a decision. See [AI camera challan](/ai-camera-challan).
- To pay, generate a **PSID** in ePay Punjab. Full steps: [how to pay e-challan online](/blog/how-to-pay-e-challan-online).`,
    },
  ],
  faqs: [
    { q: "What is the helmet fine in Punjab in 2026?", a: "Reports and the Punjab Traffic Police schedule list Rs 2,000 for riding a motorcycle without a helmet under the 2025 rules. Amounts can be revised, so the figure printed on your actual e-challan is the one you must pay." },
    { q: "How much is a signal violation challan for a car?", a: "News reports put it at Rs 5,000 for cars up to 2000cc in Punjab, with a higher amount reported for cars above 2000cc. Public service vehicles face up to Rs 15,000. Check your challan for the exact figure." },
    { q: "Why does this list say 'not yet verified' for some fines?", a: "We only publish amounts we can trace to an official schedule or a reliable news report. Where sources conflict or we couldn't confirm a number, we say so rather than guess. Your challan always shows the correct amount." },
    { q: "Are Islamabad fines the same as Punjab fines?", a: "No. Islamabad Traffic Police follows a separate schedule. For example, ITP has warned of fines plus bike impoundment for not wearing a helmet, and has registered FIRs for some violations instead of only fining drivers." },
    { q: "What are demerit points?", a: "Demerit points are penalty points added to your driving licence for violations under Punjab's 2025 rules. A signal violation was reported as 4 points. Too many points can lead to licence suspension. Point values are still being clarified, so treat reports as indicative." },
    { q: "Where can I see the official fine schedule?", a: "Check the Punjab Police or PSCA websites for Punjab, and the Islamabad Capital Police website for Islamabad. Official schedules are the final authority. This page summarises reported amounts with sources to help you understand them." },
  ],
  sources: [
    { label: "Punjab Police (official)", href: "https://punjabpolice.gov.pk/" },
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Islamabad Capital Police (official)", href: "https://islamabadpolice.gov.pk/" },
  ],
  related: ["/e-challan-check", "/bike-challan-check", "/car-challan-check", "/ai-camera-challan", "/islamabad-e-challan-check"],
};

export default page;

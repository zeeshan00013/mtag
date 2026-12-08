/*
  Primary keyword: about mtag bike islamabad
  TODO(owner): add real people (names, short bios) for E-E-A-T.
*/
const page = {
  path: "/about",
  title: "About Us: Independent E-Challan & M-Tag Guide",
  description:
    "About MTag Bike Islamabad: an independent, non-government guide that explains e-challan checks and M-Tag registration in simple words, with sources.",
  h1: "About MTag Bike Islamabad",
  image: { src: "/images/about-mtag-bike-islamabad.webp", alt: "About MTag Bike Islamabad independent road-rules guide" },
  intro: `**MTag Bike Islamabad** is an independent information website. We explain how to check and pay traffic e-challans in Punjab and Islamabad, and how M-Tag registration works, in simple words that anyone can follow on a phone.

We are **not** a government website, and we're not connected to PSCA, Islamabad Traffic Police, ICT Excise, NHMP or any other authority.`,
  sections: [
    {
      title: "Why we started",
      body: `When Islamabad made M-Tags compulsory for motorcycles in early 2026, thousands of riders were confused about documents, centres and deadlines. At the same time, Punjab's camera e-challans were spreading to more cities, and people kept asking the same questions: *How do I check my challan? Is this SMS real? Why does it say no record found?*

We started this site to answer those questions clearly, and to send people to the **official** portals instead of lookalike websites.`,
    },
    {
      title: "How we write and check our guides",
      body: `- **Official sources first.** We link to government portals (.gop.pk / .gov.pk) and cite reliable news reports for dates and figures.
- **No guessing.** If we can't confirm a fee, number or link, we say so on the page instead of making one up.
- **Dated pages.** Every page shows a "Last updated" date.
- **Corrections welcome.** If something is wrong or outdated, tell us via the [contact page](/contact) and we'll review it.`,
    },
    {
      title: "What we don't do",
      body: `- We **don't** check challans for you or show challan data.
- We **don't** ask for or store your CNIC.
- We **don't** issue M-Tags, take payments for government services, or act as agents.
- We **don't** give legal advice.

Read our full [disclaimer](/disclaimer) and [privacy policy](/privacy-policy).`,
    },
    {
      title: "Start here",
      body: `- [Online challan check](/e-challan-check)
- [M-Tag registration](/m-tag-registration)
- [Traffic challan fines list](/challan-fines-list)`,
    },
  ],
  related: ["/e-challan-check", "/m-tag-registration", "/contact", "/disclaimer"],
};

export default page;

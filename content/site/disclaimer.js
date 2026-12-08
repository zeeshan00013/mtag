import { SITE, DISCLAIMER } from "@/lib/site";

const page = {
  path: "/disclaimer",
  title: "Disclaimer: Not a Government Website | MTag Bike Islamabad",
  description:
    "Disclaimer: MTag Bike Islamabad is an independent guide, not a government website. We don't store or show challan data. Use the official portals.",
  h1: "Disclaimer",
  intro: `**${DISCLAIMER}**

${SITE.name} is an independent information website. It is **not owned by, affiliated with or endorsed by** any government body, including the Punjab Safe Cities Authority (PSCA), Punjab Police, Islamabad Capital Police / Islamabad Traffic Police, ICT Excise & Taxation Department, the National Highways & Motorway Police, FWO or NHA.`,
  sections: [
    {
      title: "Information only",
      body: `Our guides are for general information. Rules, fines, fees, deadlines and procedures change. We try to keep pages accurate and dated, but we **can't guarantee** that every detail is current. Always confirm with the official source before acting, especially before paying anything.`,
    },
    {
      title: "No challan data, no CNIC",
      body: `We don't access, store or display challan records. The vehicle-number helper on our pages only formats your number plate in your browser and opens the official portal. Only the official portals can show your real challans.`,
    },
    {
      title: "Not legal advice",
      body: `Nothing on this website is legal advice. For FIRs, court matters or disputes, consult a qualified lawyer or the concerned authority.`,
    },
    {
      title: "External links",
      body: `We link to government websites and news reports so you can check facts yourself. We're not responsible for the content or availability of external sites. If an official link stops working, please [tell us](/contact).`,
    },
    {
      title: "Names and trademarks",
      body: `Names of government bodies and services are used only to describe them accurately. "M-Tag" refers to the RFID vehicle tag system; we use the term descriptively.`,
    },
  ],
};

export default page;

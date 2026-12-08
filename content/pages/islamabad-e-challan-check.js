/*
  Primary keyword: islamabad e challan check
  Secondary: e challan check islamabad, itp challan check, e challan check by vehicle number near islamabad,
             islamabad traffic police challan, pay islamabad challan online
*/
const page = {
  path: "/islamabad-e-challan-check",
  challan: true,
  helperRegion: "islamabad",
  title: "Islamabad E-Challan Check Online: ITP Traffic Fines",
  description:
    "Islamabad e-challan check by vehicle number on the Islamabad Traffic Police site. Helmet rules, FIR cases, Safe City cameras and how to pay an ITP challan.",
  h1: "Islamabad E-Challan Check (Islamabad Traffic Police)",
  image: {
    src: "/images/islamabad-e-challan-check-itp.webp",
    alt: "Islamabad e-challan check on the Islamabad Traffic Police website",
  },
  portals: ["islamabadEchallan", "islamabadPolice"],
  intro: `**Quick answer:** For an Islamabad e-challan check, open the **Islamabad Capital Police** website, go to the e-challan / traffic section, and search with your **vehicle registration number**. Islamabad challans are issued by Islamabad Traffic Police (ITP) and Safe City Islamabad. They are **not** on the Punjab PSCA portal.

Islamabad has been strict on enforcement in 2025–26: compulsory helmets for all riders, and in some cases FIRs instead of just fines. Here's how to check, pay and avoid ITP challans.

{{portalButtons}}`,
  howTo: {
    name: "How to check e-challan in Islamabad by vehicle number",
    steps: [
      { name: "Open the Islamabad Police website", text: "Go to [islamabadpolice.gov.pk](https://islamabadpolice.gov.pk/) and look for the e-challan or traffic section." },
      { name: "Enter your vehicle number", text: "Type it exactly as registered. Islamabad plates often look like ICT-AB-123 or a similar format." },
      { name: "View pending challans", text: "Note the challan ID, date and amount for each one." },
      { name: "Pay using the challan ID", text: "Use the payment options shown on the challan or the ITP site. Keep your receipt." },
    ],
  },
  sections: [
    {
      title: "Islamabad e-challan check: step by step",
      body: `{{steps}}

{{vehicleHelper}}

> We are still verifying a direct link to the ITP challan checker. Until then, use the main Islamabad Police website and open its traffic / e-challan section.`,
    },
    {
      title: "Islamabad rules that cause the most challans",
      body: `- **Helmet for everyone on a motorcycle:** ITP made helmets compulsory for riders **regardless of gender** ([Tribune, Oct 2025](https://tribune.com.pk/story/2554018/helmets-made-compulsory-for-motorcycle-riders-in-islamabad-regardless-of-gender)). ITP has also warned riders of a fine and possible impoundment for riding without one.
- **One-way violations:** these were the largest group of cases in a June 2026 FIR drive. Of 496 cases in two weeks, **312 were for one-way driving** ([Dawn](https://www.dawn.com/news/2004448)).
- **Lane discipline on Srinagar Highway, Kashmir Highway and the Expressway**, where heavy traffic and speed checks are common.
- **M-Tag on motorcycles and vehicles entering the city**; see our [M-Tag enforcement status](/deadline-enforcement) page.`,
    },
    {
      title: "FIR instead of a fine: what that means",
      body: `In 2026, ITP began registering **FIRs** for some serious or repeated violations instead of only issuing a fine ([ProPakistani, June 2026](https://propakistani.pk/2026/06/02/islamabad-traffic-police-is-filing-firs-against-citizens-instead-of-fines/)). An FIR is a criminal case record. It is more serious than a challan and can't simply be paid online.

If you receive an FIR for a traffic violation, contact a lawyer or the concerned police station for guidance. Don't rely on any website, including this one, for legal advice.`,
    },
    {
      title: "Live near Rawalpindi? Check both portals",
      body: `Thousands of people commute between Rawalpindi and Islamabad every day. A single trip can pass both **Punjab (PSCA)** cameras in Rawalpindi and **ITP / Safe City Islamabad** cameras. Each system only shows its own challans, so:

- Islamabad-registered vehicle driving in Pindi → check the [Punjab e-challan portal](/punjab-e-challan-check) too.
- Punjab-registered vehicle driving in Islamabad → check the Islamabad Police site too.

Safe City Islamabad has also worked on sharing e-challan data with other provinces, such as Sindh ([ARY News](https://arynews.tv/safe-city-islamabad-integrates-with-sindh-to-issue-e-challans)), so out-of-province vehicles can still receive challans.`,
    },
    {
      title: "How big is enforcement in Islamabad?",
      body: `Enforcement is active and visible. For example, ITP said it penalised **44,078** vehicles, motorcycles and public transport vehicles in one month in 2026 ([ProPakistani, Aug 2026](https://propakistani.pk/2026/08/21/islamabad-traffic-police-penalizes-over-44000-vehicles/)). The simplest protection is to follow the rules and check your challans regularly.`,
    },
  ],
  faqs: [
    { q: "How do I check my e-challan in Islamabad?", a: "Visit the Islamabad Capital Police website, open the e-challan or traffic section, and enter your vehicle registration number. Pending challans appear with a challan ID and amount. Islamabad challans don't appear on the Punjab PSCA portal, so use the ITP site." },
    { q: "Is the Islamabad e-challan the same as the Punjab e-challan?", a: "No. Islamabad Traffic Police and Safe City Islamabad issue challans in the capital. Punjab Safe Cities Authority issues challans in Punjab. They use different websites, so if you drive in both areas, check both." },
    { q: "What is the helmet rule in Islamabad?", a: "Helmets are compulsory for motorcycle riders in Islamabad regardless of gender. ITP has warned that riders without helmets face a fine and possible impoundment of the motorcycle. Wear a proper helmet with the strap fastened every time." },
    { q: "Can I pay an Islamabad challan online?", a: "Yes. Use the challan ID to pay through the payment options shown on your challan or the Islamabad Police website, which usually include bank channels. Keep your receipt until the challan shows as paid." },
    { q: "Why did ITP register an FIR instead of a challan?", a: "For some serious or repeated violations, ITP has registered FIRs rather than only issuing fines. One-way driving made up most of the cases in a 2026 drive. An FIR is a legal case, so seek proper legal advice if you receive one." },
    { q: "Can I check an Islamabad challan near me by vehicle number from my phone?", a: "Yes. The Islamabad Police website works on mobile browsers. You only need your vehicle number. There's no need to visit an office just to check whether a challan exists." },
  ],
  sources: [
    { label: "Islamabad Capital Police (official)", href: "https://islamabadpolice.gov.pk/" },
    { label: "Dawn: ITP registers FIRs against violators", href: "https://www.dawn.com/news/2004448" },
  ],
  related: ["/e-challan-check", "/e-challan-check/rawalpindi", "/bike-challan-check", "/deadline-enforcement", "/m-tag-registration"],
};

export default page;

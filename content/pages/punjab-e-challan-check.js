/*
  Primary keyword: punjab e challan check
  Secondary: punjab challan check online, e challan punjab online check by vehicle number,
             punjab vehicle challan check, punjab traffic challan check, challan verification punjab,
             how to check online challan in punjab
*/
const page = {
  path: "/punjab-e-challan-check",
  challan: true,
  title: "Punjab E-Challan Check by Vehicle Number (PSCA Guide)",
  description:
    "Punjab e-challan check online by vehicle number and CNIC on the PSCA portal. Covers 24+ districts, challan verification, the Public Safety App and payment.",
  h1: "Punjab E-Challan Check by Vehicle Number",
  image: {
    src: "/images/punjab-e-challan-check-by-vehicle-number.webp",
    alt: "Punjab e-challan check by vehicle number on the PSCA portal",
  },
  portals: ["pscaEchallan", "psca", "epayPunjabIos", "punjabPolice"],
  intro: `**Quick answer:** For a Punjab e-challan check, go to **echallan.psca.gop.pk**, type your **vehicle number** and the **owner's CNIC**, and search. This one portal covers camera challans from Lahore and the other Punjab districts where PSCA's system is live, so you don't need a separate site for each city.

The Punjab Safe Cities Authority (PSCA) runs the cameras and the portal. Below you'll find how online challan verification in Punjab works, which areas are covered, and how to use the mobile app.

{{portalButtons}}`,
  howTo: {
    name: "How to check online challan in Punjab by vehicle number",
    steps: [
      { name: "Open echallan.psca.gop.pk", text: "Use Chrome or Safari. Make sure the address is exactly **echallan.psca.gop.pk**. Lookalike domains exist." },
      { name: "Type the vehicle number", text: "Enter it as printed on your registration, letters and digits, e.g. LEA-1234 or FDA-21-987." },
      { name: "Type the owner's CNIC (13 digits)", text: "No dashes are needed on most forms. It must be the CNIC of the registered owner." },
      { name: "Search and open the challan", text: "Each challan shows the violation type, date, time, location, fine and a camera photo." },
      { name: "Note the challan number", text: "You'll need it to generate a PSID for payment, or to file a review request." },
    ],
  },
  sections: [
    {
      title: "Punjab e-challan check online: the steps",
      body: `{{steps}}

{{vehicleHelper}}`,
    },
    {
      title: "Which cities are covered?",
      body: `PSCA started with Lahore and has expanded across the province. A PSCA spokesperson has said the AI-based e-challan system is active in **24 districts**, covering **19 categories** of violations ([Daily Times](https://dailytimes.com.pk/1416374/punjab-expands-ai-based-digital-traffic-enforcement-to-24-districts/)). Recent expansions include:

| City | Status (from news reports) |
|---|---|
| Lahore | The original Safe City; the longest-running e-challan system |
| Rawalpindi | Live since Nov 2025; 14 new locations added in July 2026 |
| Faisalabad | Launched Nov 2025, with Safe City and monitoring cameras |
| Other districts | Rolled out in phases; check PSCA for your district |

All of these feed into the **same portal**, so one Punjab vehicle challan check covers them all. City-specific tips are in our [Lahore](/e-challan-check/lahore), [Rawalpindi](/e-challan-check/rawalpindi), [Faisalabad](/e-challan-check/faisalabad), [Multan](/e-challan-check/multan) and [Sialkot](/e-challan-check/sialkot) guides.`,
    },
    {
      title: "Challan verification in Punjab (is this challan real?)",
      body: `Sometimes you get an SMS or a paper notice and aren't sure if it's genuine. **Online challan verification in Punjab** is simple: if a challan is real, it will appear on the official PSCA portal under your vehicle number.

- If it **is on the portal**, it's genuine. Pay or contest it there.
- If it **is not on the portal**, don't pay from a link in the message. Fake "challan" SMS and WhatsApp messages are a known scam.
- Never share an OTP or bank PIN with anyone claiming to be traffic police.`,
    },
    {
      title: "Using the PSCA Public Safety App",
      body: `PSCA also offers the **Public Safety App**, which can display e-challan records linked to your details ([ProPakistani, Oct 2026](https://propakistani.pk/2026/10/27/how-to-check-punjab-e-challan-online-through-psca-public-safety-app/)). Download it only from the official Play Store or App Store listing published by PSCA, and check the publisher name before installing.

The app is handy if you check often, or have more than one vehicle.`,
    },
    {
      title: "Paying a Punjab e-challan",
      body: `Payment uses a **PSID** from ePay Punjab. You can pay it through a bank app, ATM, branch, JazzCash or Easypaisa. Step-by-step instructions are on the [online challan check](/e-challan-check#how-to-pay-your-e-challan) hub and in our [how to pay e-challan online](/blog/how-to-pay-e-challan-online) article.`,
    },
  ],
  faqs: [
    { q: "What is the official website for Punjab e-challan check?", a: "The official Punjab Safe Cities Authority portal is echallan.psca.gop.pk. Enter the vehicle number and the owner's CNIC to see pending challans. Be careful with lookalike addresses. The genuine domain ends in .gop.pk, and we link to it directly from this page." },
    { q: "Can I check a Punjab challan for any city on one website?", a: "Yes. Camera challans from Lahore, Rawalpindi, Faisalabad and the other Punjab districts in PSCA's system all appear on the same PSCA portal. You don't need a separate website for each city. Just search with your vehicle number and CNIC." },
    { q: "How do I verify that a challan SMS is genuine?", a: "Check the vehicle on the official PSCA portal. If the challan appears there, it is real. If it doesn't, ignore the message, and never pay through a link sent by an unknown number. Real traffic police will not ask for your OTP or PIN." },
    { q: "Can I check e-challan Punjab online with a picture?", a: "Yes. Most PSCA e-challans include a camera image of your vehicle at the time of the violation. Open the challan on the portal to see it, then zoom in to confirm the plate and model match your vehicle." },
    { q: "What does 'Punjab vehicle challan check' cover?", a: "It covers electronic challans from Safe City and traffic cameras in Punjab. It does not include Islamabad Traffic Police challans or motorway police challans. Those are checked separately. Paper tickets from wardens show the payment details on the ticket itself." },
    { q: "Is 'online chalan verification Punjab' different from e-challan check?", a: "No, it's the same thing spelled differently. 'Chalan verification' simply means confirming on the official PSCA portal whether a challan exists for your vehicle and whether it is real." },
    { q: "How long does it take for a new challan to appear online?", a: "Camera challans are processed and then added to the system, so they may not appear the same minute. If you think you were caught, check again after a few days. Check monthly to make sure nothing is missed." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Punjab Safe Cities Authority (official)", href: "https://psca.gop.pk/" },
    { label: "Punjab Police (official)", href: "https://punjabpolice.gov.pk/" },
  ],
  related: ["/e-challan-check", "/e-challan-check/lahore", "/ai-camera-challan", "/challan-fines-list", "/car-challan-check"],
};

export default page;

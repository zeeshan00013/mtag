/*
  Primary keyword: online challan check
  Secondary: e challan check online, challan check online, e challan check by vehicle number,
             e challan online check, challan check, e challan check 2026
*/
const page = {
  path: "/e-challan-check",
  challan: true,
  title: "Online Challan Check 2026: E-Challan by Vehicle Number",
  description:
    "Online challan check guide for Punjab and Islamabad: check e-challan by vehicle number and CNIC on official portals, pay online, and contest wrong fines.",
  h1: "Online Challan Check: How to Check Your E-Challan by Vehicle Number",
  image: {
    src: "/images/e-challan-check-online-punjab-islamabad.webp",
    alt: "Online challan check guide for Punjab and Islamabad by vehicle number",
  },
  portals: ["pscaEchallan", "islamabadPolice", "epayPunjabIos", "islamabadEchallan"],
  intro: `**Quick answer:** For an online challan check in Punjab, open the PSCA e-challan portal, enter your **vehicle number** and the owner's **CNIC**, and press search. In Islamabad, use the Islamabad Traffic Police website with your vehicle number. Both are free and take about one minute.

This page shows you exactly how to do an e challan check online, step by step, then how to pay, how to see the camera picture, and what to do if the challan is wrong. We are an independent guide, so we send you to the **official portals** below. We never show or store challan data.

{{portalButtons}}`,
  howTo: {
    name: "How to do an online challan check by vehicle number (Punjab)",
    steps: [
      {
        name: "Open the official PSCA e-challan portal",
        text: "Go to [echallan.psca.gop.pk](https://echallan.psca.gop.pk/). Check that the address ends in **.gop.pk** before you type anything.",
        screenshot: { src: "/images/screenshots/psca-portal-home.webp", alt: "PSCA e-challan portal home page" },
      },
      {
        name: "Enter your vehicle number",
        text: "Type the registration number exactly as it is on your number plate or registration book, for example LEA-1234. A wrong letter is the most common reason for 'no record found'.",
        screenshot: { src: "/images/screenshots/psca-portal-vehicle-number.webp", alt: "Entering vehicle number on the PSCA e-challan portal" },
      },
      {
        name: "Enter the owner's CNIC",
        text: "Use the 13-digit CNIC of the person the vehicle is registered to, not the driver. If you bought a used bike or car and it is not transferred yet, the old owner's CNIC is still linked.",
      },
      {
        name: "Search and read the result",
        text: "If there is a challan, you will see the violation, date, location, amount and usually a **camera picture** of the vehicle. If it says no challan, you have nothing pending on that number.",
        screenshot: { src: "/images/screenshots/psca-portal-result.webp", alt: "PSCA e-challan result with picture and fine amount" },
      },
      {
        name: "Pay or request a review",
        text: "Note the challan number. Then pay through ePay Punjab with a PSID, or use the portal's review option if you think the challan is wrong. Both are explained below.",
      },
    ],
  },
  sections: [
    {
      title: "Online challan check in 5 steps",
      body: `These steps are for the PSCA e-challan portal, which covers Safe City cameras in Punjab. For Islamabad, the idea is the same, but the site is different. See our [Islamabad e-challan check](/islamabad-e-challan-check) guide.

{{steps}}

{{vehicleHelper}}

> **Tip:** Keep your registration book or smart card handy. Copy the number exactly from it, not from memory.`,
    },
    {
      title: "Which portal should I use?",
      body: `The right portal depends on **where your vehicle is registered and where the challan was issued**. Here is a simple table:

| Your situation | Where to check |
|---|---|
| Car or bike registered in Punjab, challan from a Safe City camera | [PSCA e-challan portal](https://echallan.psca.gop.pk/) |
| Challan from Islamabad Traffic Police (ITP) | [Islamabad Police website](https://islamabadpolice.gov.pk/) |
| Speeding or lane challan on a motorway | See our [motorway challan check](/motorway-challan-check) guide |
| Paper challan from a warden on the road | The ticket itself shows the amount and how to pay |

Cameras in Rawalpindi, Faisalabad and many other districts send challans through the same PSCA system. If you live near the twin cities, you may need to check **both** the Punjab and Islamabad portals.`,
    },
    {
      title: "Check by vehicle type and city",
      body: `We have separate, detailed guides for each common situation:

- [Bike challan check](/bike-challan-check): motorcycles, scooters and e-bikes
- [Car challan check](/car-challan-check): private cars, including 1000cc to 2000cc+
- [Punjab e-challan check by vehicle number](/punjab-e-challan-check)
- [AI camera challan](/ai-camera-challan): seeing the challan picture and the review portal
- [Traffic challan fines list](/challan-fines-list): how much each violation costs

**City guides:** [Lahore](/e-challan-check/lahore) · [Rawalpindi](/e-challan-check/rawalpindi) · [Faisalabad](/e-challan-check/faisalabad) · [Multan](/e-challan-check/multan) · [Sialkot](/e-challan-check/sialkot)`,
    },
    {
      title: "How to pay your e-challan",
      body: `In Punjab, e-challans are paid using a **PSID** (Payment Slip ID). The PSID is a 17-digit number linked to your challan and the exact amount. According to [PITB](https://pitb.gov.pk/node/7252), the PSID can be paid through internet banking, ATMs or over the counter at banks.

### Option 1: ePay Punjab app
1. Install ePay Punjab ([App Store](https://apps.apple.com/app/id1465068821); search "ePay Punjab" on Google Play).
2. Open the e-challan (Safe City) option and enter your challan details.
3. The app creates a PSID. Pay from your bank card, bank app or mobile wallet.

### Option 2: Bank app, ATM or branch
Most banks on the 1-Link network list Punjab government payments under **Bill Payment**. Look for "Government of Punjab" or "GoPb", enter the PSID and pay. At a branch, take a printout of the PSID to the cashier.

### Option 3: JazzCash or Easypaisa
Punjab Police has said challans can be paid through JazzCash, Easypaisa and online banking. Menu names change often, so search for "PSID" or "ePay Punjab" in the app.

> **Common mistake:** A PSID expires after a few days. If the payment fails, make a new PSID instead of retrying the old one.

Read the full guide: [how to pay e-challan online](/blog/how-to-pay-e-challan-online).`,
    },
    {
      title: "How to contest a wrong challan",
      body: `Cameras sometimes make mistakes. The most common are a misread number plate, a cloned plate, or a vehicle you already sold. PSCA added an **online review feature** to its e-challan portal, where you can explain the problem and upload proof. Use it to file a review request.

1. Open the challan on the [PSCA portal](https://echallan.psca.gop.pk/) and look carefully at the picture.
2. Choose the review or complaint option for that challan.
3. Explain clearly what is wrong, e.g. "the picture shows a different bike model".
4. Upload proof: your registration book, a sale/transfer letter, or a photo of your real vehicle.
5. Save the complaint number and check back for the decision.

**Don't pay a challan you are contesting** until you get a decision. Paying usually closes the case. Full details are in our [AI camera challan and review portal](/ai-camera-challan) guide.`,
    },
    {
      title: "What happens if you don't pay?",
      body: `Unpaid challans don't disappear. Punjab has introduced stricter rules for repeat and unpaid violations under the 2025 amendments to the Motor Vehicles Ordinance, and these may include demerit points on your licence. Islamabad Traffic Police has also registered FIRs in some cases instead of only fining drivers ([Dawn, June 2026](https://www.dawn.com/news/2004448)).

In practice, unpaid challans can cause problems when you **transfer or sell the vehicle**, renew your licence, or get stopped at a checkpoint. Checking once a month takes one minute and avoids these surprises.`,
    },
    {
      title: "Safety: avoid fake challan websites",
      body: `Many websites look official but are not. Some ask for your CNIC and then show nothing useful, and some may misuse your details. Follow these rules:

- Only enter your CNIC on sites ending in **.gop.pk** or **.gov.pk**.
- Never pay a challan through a link sent on WhatsApp or SMS from an unknown number.
- No real portal asks for your bank PIN or OTP to "check" a challan.
- This website will never ask for your CNIC. Our [vehicle number helper](#online-challan-check-in-5-steps) only formats the plate in your browser.`,
    },
  ],
  faqs: [
    {
      q: "How can I check my challan online by vehicle number?",
      a: "In Punjab, open echallan.psca.gop.pk, enter the vehicle number and the owner's CNIC, and click search. In Islamabad, use the Islamabad Traffic Police website. Both are free. You will see any pending challan with the date, place, fine amount and usually a camera picture.",
    },
    {
      q: "Is online challan check free?",
      a: "Yes. Checking your e-challan on the official PSCA or Islamabad Police website is completely free. You only pay the fine itself if a challan exists. Be careful of websites that charge a fee to 'check' your challan. They have no special access and you don't need them.",
    },
    {
      q: "Can I check e-challan without CNIC?",
      a: "The PSCA Punjab portal asks for both the vehicle number and the owner's CNIC. That protects privacy, so strangers cannot look up your fines. Islamabad's system has generally worked with the vehicle number. If you don't know the owner's CNIC for a used vehicle, ask the previous owner or complete the transfer first.",
    },
    {
      q: "Why does the portal say 'no record found'?",
      a: "Usually the vehicle number or CNIC was typed wrongly, or the CNIC is not the registered owner's. It can also mean there is no challan, or the challan was issued by a different authority, such as Islamabad or the motorway police. Re-check the number from your registration book and try the other portal.",
    },
    {
      q: "How do I see the picture of my e-challan?",
      a: "When you open a challan on the PSCA portal, it normally shows the camera image of your vehicle at the time of the violation. Zoom in to check the number plate and vehicle model. If the picture does not match your vehicle, use the review option to contest it.",
    },
    {
      q: "How many days do I have to pay an e-challan?",
      a: "The due date is printed on the challan itself, so check it there. Do not wait until the last day, because a PSID can expire and bank payments may take time to update. If you think the challan is wrong, request a review before the due date instead of ignoring it.",
    },
    {
      q: "Is 'e chalan' or 'echallan' the same as e-challan?",
      a: "Yes. 'Chalan', 'challan', 'e-challan' and 'echallan' are all spellings of the same thing: an electronic traffic fine issued from camera footage or a warden's device. Whatever you search for, the official place to check in Punjab is the PSCA e-challan portal.",
    },
    {
      q: "Is this website the official e-challan site?",
      a: "No. MTag Bike Islamabad is an independent information guide. We do not issue, store or show challans. We explain the process in simple words and link you to the official government portals, which are the only places that can show your real challan.",
    },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "PITB: traffic challan payment through e-Pay Punjab", href: "https://pitb.gov.pk/node/7252" },
    { label: "Islamabad Capital Police (official)", href: "https://islamabadpolice.gov.pk/" },
    { label: "Dawn: PSCA e-challan portal launch", href: "https://www.dawn.com/news/1440313" },
  ],
  related: [
    "/bike-challan-check",
    "/punjab-e-challan-check",
    "/islamabad-e-challan-check",
    "/ai-camera-challan",
    "/challan-fines-list",
    "/motorway-challan-check",
  ],
};

export default page;

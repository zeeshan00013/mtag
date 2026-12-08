/*
  Primary keyword: car challan check
  Secondary: car e challan check, car challan check punjab, online car challan check punjab,
             car challan check by number plate
*/
const page = {
  path: "/car-challan-check",
  challan: true,
  title: "Car Challan Check Punjab & Islamabad: E-Challan Guide",
  description:
    "Car challan check online for Punjab and Islamabad: use the official portal with your number plate and CNIC, see fines by engine size, and pay safely.",
  h1: "Car Challan Check Online in Punjab & Islamabad",
  image: {
    src: "/images/car-e-challan-check-punjab.webp",
    alt: "Car challan check Punjab by number plate on the official portal",
  },
  portals: ["pscaEchallan", "islamabadPolice"],
  intro: `**Quick answer:** For a car challan check in Punjab, open the PSCA e-challan portal and enter the **car's registration number** and the **registered owner's CNIC**. Any camera challan shows up with its picture, location and amount. For Islamabad-registered cars, check the Islamabad Traffic Police website.

Car fines in Punjab now depend on **engine size**, so the same violation can cost more for a bigger car. Below: how to check, what the fines look like, and tips for families and companies that run more than one car.

{{portalButtons}}`,
  howTo: {
    name: "How to do a car e-challan check in Punjab",
    steps: [
      { name: "Get the registration details", text: "Take the number from the registration book or smart card, including any year digits, e.g. LEC-19-4321." },
      { name: "Open the PSCA portal", text: "Go to [echallan.psca.gop.pk](https://echallan.psca.gop.pk/) on your phone or computer." },
      { name: "Enter number and owner CNIC", text: "Company cars are usually registered against the company or a director's CNIC. Use whatever is on the registration." },
      { name: "Review each challan", text: "Check the photo, time and place. Ask whoever was driving at that time, especially for family or office cars." },
      { name: "Pay through PSID or request review", text: "Generate a PSID in ePay Punjab to pay, or use the portal's review feature if the photo is not your car." },
    ],
  },
  sections: [
    {
      title: "Online car challan check: step by step",
      body: `{{steps}}

{{vehicleHelper}}`,
    },
    {
      title: "Car fines depend on engine size",
      body: `Under Punjab's 2025 rule changes, cars are grouped by engine capacity. Reported fines for a **signal violation**:

| Vehicle | Reported signal-violation fine |
|---|---|
| Car up to 2000cc | Rs 5,000 |
| Car above 2000cc | Rs 10,000 (one source, verify) |
| Public service vehicle | Rs 15,000 |

Source: [Daily Pakistan, Nov 2025](https://en.dailypakistan.com.pk/26-Nov-2025/punjab-bikers-car-drivers-to-face-up-to-rs15000-fine-for-traffic-signal-violations) and other news reports. Check the [full fines list](/challan-fines-list) and always go by the amount printed on your challan.`,
    },
    {
      title: "Common car e-challans from cameras",
      body: `- **Red light / signal violation**, including stopping past the stop line.
- **Over-speeding** where speed cameras are installed, and on motorways (see [motorway challan check](/motorway-challan-check)).
- **Lane violation:** changing lanes on solid lines, or using bus lanes.
- **No seat belt**, which camera images increasingly catch through the windscreen.
- **Using a mobile phone** while driving.
- **Tinted windows** without permission. These are usually stopped by wardens rather than caught on camera.`,
    },
    {
      title: "Tips for family and company cars",
      body: `When several people drive one car, challans can pile up without anyone noticing.

- Set a **monthly reminder** to check every car the family or company owns.
- Keep a simple log: who took the car and when. The challan time will tell you who was driving.
- For fleets, assign one person to check and pay. Late payment causes problems at **transfer or resale**.
- Before buying a used car, ask the seller to show a clean challan check on the official portal. Use the seller's CNIC with them present.`,
    },
    {
      title: "Car registered in Islamabad?",
      body: `Islamabad-registered cars are checked through the Islamabad Traffic Police system, not PSCA. If you drive into Rawalpindi or Lahore, Punjab cameras may also challan you. In that case, check the PSCA portal too. Our [Islamabad e-challan check](/islamabad-e-challan-check) page has the full steps. Cars entering Islamabad also need an M-Tag; see [what is M-Tag](/what-is-m-tag).`,
    },
  ],
  faqs: [
    { q: "How can I check my car challan in Punjab?", a: "Visit the PSCA e-challan portal, enter your car's registration number and the owner's CNIC, and search. You'll see any pending camera challans with a photo, time, place and amount. It is free and works on a mobile phone." },
    { q: "Is the car e-challan fine the same for all cars?", a: "No. Under the 2025 Punjab rules, reported fines are higher for cars above 2000cc than for smaller cars, and higher again for public service vehicles. Always rely on the amount printed on your challan, as schedules are updated." },
    { q: "My company car got a challan. Who pays?", a: "Legally the challan is linked to the registered owner, usually the company. Most companies ask the employee who was driving at that time to pay. Keep a driving log so you can match the challan time to the driver." },
    { q: "Can I sell my car with unpaid challans?", a: "Unpaid challans can delay or complicate a vehicle transfer. Buyers increasingly ask for a clean challan check. Clear or contest all challans before you sell to avoid problems for both sides." },
    { q: "How do I check a car e-challan in Islamabad?", a: "Use the Islamabad Traffic Police website and search with your vehicle number. ITP challans are separate from Punjab's PSCA challans. If you drive in both areas, check both portals." },
    { q: "Do Safe City cameras check seat belts?", a: "Cameras can capture the driver through the windscreen, and seat belt violations are among the categories enforced in Punjab's AI-based system. Wear your seat belt every time, even for short trips in the city." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Islamabad Capital Police (official)", href: "https://islamabadpolice.gov.pk/" },
  ],
  related: ["/e-challan-check", "/punjab-e-challan-check", "/challan-fines-list", "/motorway-challan-check", "/islamabad-e-challan-check"],
};

export default page;

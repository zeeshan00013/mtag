/*
  Primary keyword: bike challan check
  Secondary: bike challan check online, motorcycle challan check, bike e challan check by vehicle number,
             e bike challan, how to check bike challan online, online bike challan check
*/
const page = {
  path: "/bike-challan-check",
  challan: true,
  title: "Bike Challan Check Online: Motorcycle E-Challan Guide",
  description:
    "Bike challan check online in Punjab and Islamabad by number plate and CNIC. Common motorcycle e-challans, helmet fines, e-bikes and how to pay.",
  h1: "Bike Challan Check Online (Motorcycle & E-Bike)",
  image: {
    src: "/images/bike-e-challan-check-punjab.webp",
    alt: "Bike challan check online by motorcycle number plate in Punjab",
  },
  portals: ["pscaEchallan", "islamabadPolice"],
  intro: `**Quick answer:** To do a bike challan check, open the PSCA e-challan portal (Punjab) and enter your **motorcycle number** plus the **owner's CNIC**. For a bike registered in Islamabad, check on the Islamabad Traffic Police website. Motorcycle e-challans appear on the same portal as cars.

Motorcyclists get more camera challans than anyone else, mostly for **no helmet**, **signal violation** and **wrong-way driving**. This guide shows how to check bike challan online, what the common violations are, and how to avoid them.

{{portalButtons}}`,
  howTo: {
    name: "How to check bike challan online",
    steps: [
      { name: "Find your bike's registration number", text: "Copy it from the registration book or smart card, e.g. LEB-22-5678. Many bike plates include a year part. Type it exactly." },
      { name: "Open the official portal", text: "For Punjab bikes use [echallan.psca.gop.pk](https://echallan.psca.gop.pk/). For Islamabad bikes use the [Islamabad Police](https://islamabadpolice.gov.pk/) website." },
      { name: "Enter the owner's CNIC", text: "Use the CNIC of the person whose name is on the registration, even if someone else rides the bike." },
      { name: "Check the picture", text: "Open each challan and zoom into the photo. Confirm that it is your motorcycle, the right model and colour." },
      { name: "Pay or contest", text: "Pay through ePay Punjab using a PSID, or file a review on the portal if the picture shows a different bike." },
    ],
  },
  sections: [
    {
      title: "Bike challan check online: step by step",
      body: `{{steps}}

{{vehicleHelper}}

> **Note for new bike owners:** If you bought a used motorcycle on an "open letter" (not transferred), challans still go to the **old owner's** CNIC. Get the transfer done so you can check and pay challans yourself.`,
    },
    {
      title: "Most common motorcycle challans",
      body: `Safe City cameras are trained to spot a few violations on bikes very reliably. These are the ones riders get most:

- **No helmet:** for the rider, and in Islamabad, helmets are compulsory for riders regardless of gender ([Tribune, 2025](https://tribune.com.pk/story/2554018/helmets-made-compulsory-for-motorcycle-riders-in-islamabad-regardless-of-gender)).
- **Red signal violation:** crossing after the light turns red, or stopping on the zebra crossing.
- **Wrong way / one-way violation:** riding against traffic on a service road.
- **Riding in the wrong lane** or on the footpath.
- **No number plate, or a fancy/unclear plate:** cameras can't read it, and wardens stop you for it.
- **Triple riding:** more people on the bike than allowed.

The exact fine depends on the province and the latest rules. See our [traffic challan fines list](/challan-fines-list) for current amounts with sources.`,
    },
    {
      title: "Bike challan fines in Punjab (2025–26 rules)",
      body: `Punjab raised fines with the 2025 amendments to the Motor Vehicles Ordinance. News reports and the Punjab Traffic Police fine schedule give these figures for motorcycles:

| Violation (motorcycle) | Reported fine | Source |
|---|---|---|
| Riding without helmet | Rs 2,000 | Punjab Traffic Police fine schedule (2026) |
| Signal violation | Rs 2,000 | [Daily Pakistan, Nov 2025](https://en.dailypakistan.com.pk/26-Nov-2025/punjab-bikers-car-drivers-to-face-up-to-rs15000-fine-for-traffic-signal-violations) |

> Fines change. **The amount printed on your challan is the one you pay.** Always check the official portal.`,
    },
    {
      title: "E-bike challan: do electric bikes get challans?",
      body: `Yes. An **e-bike challan** works the same way as a petrol motorcycle challan. Electric motorcycles and scooters must be registered and carry a number plate, and riders must follow the same traffic rules, including wearing a helmet. Cameras read the plate, not the engine type.

If your electric scooter has **no registration number**, a camera can't send you an e-challan. A warden can still stop you on the road and issue a paper challan or impound the vehicle. Register it before you ride on main roads.`,
    },
    {
      title: "How to avoid bike challans",
      body: `- Wear a proper helmet with the strap closed. Cameras flag helmets carried on the arm.
- Stop **behind** the stop line, not on the zebra crossing.
- Keep your number plate clean, standard and fixed straight.
- Don't take shortcuts against traffic on service roads. These are camera hotspots.
- Check your challans **once a month** so small fines don't pile up.

Riding into Islamabad? You also need an M-Tag on your motorcycle. See our [M-Tag registration guide](/m-tag-registration).`,
    },
  ],
  faqs: [
    { q: "How do I check my bike challan by number plate?", a: "Go to the PSCA e-challan portal, type your motorcycle's registration number exactly as on the plate, and add the owner's CNIC. Press search to see all pending challans with pictures. For Islamabad-registered bikes, use the Islamabad Traffic Police website instead." },
    { q: "Can I check a motorcycle challan without CNIC?", a: "On the Punjab PSCA portal you need both the bike number and the registered owner's CNIC. This stops other people from viewing your fines. If you don't have the owner's CNIC because the bike is not transferred, ask the previous owner or complete the transfer at Excise." },
    { q: "What is the fine for no helmet in Punjab?", a: "Recent reports and the Punjab Traffic Police schedule list Rs 2,000 for riding a motorcycle without a helmet under the 2025 rules. Fines are revised from time to time, so the figure on your actual challan is the one you must pay. Check our fines list for sources." },
    { q: "Do e-bikes and electric scooters get e-challans?", a: "Yes, if they are registered and have a number plate. Cameras read the plate, so an electric motorcycle gets the same e-challan as a petrol bike. Unregistered e-scooters can't get camera challans, but wardens can stop and fine or impound them on the road." },
    { q: "Why did I get a challan for a bike I sold?", a: "Challans are sent to the registered owner. If the buyer never transferred the bike, it is still in your name. Contest the challan on the PSCA portal with a copy of your sale agreement, and ask the buyer to complete the transfer as soon as possible." },
    { q: "How can I pay a bike e-challan online?", a: "Generate a PSID for the challan through the ePay Punjab app, then pay it through your bank app, an ATM, JazzCash or Easypaisa. Keep the payment receipt. Your challan status may take a short time to update after payment." },
    { q: "Is 'bike chalan check' the same as e-challan check?", a: "Yes. 'Bike chalan', 'bike challan' and 'bike e-challan' all mean the same electronic traffic fine. You check them all on the same official portal, using your motorcycle number and the owner's CNIC." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Islamabad Capital Police (official)", href: "https://islamabadpolice.gov.pk/" },
  ],
  related: ["/e-challan-check", "/challan-fines-list", "/ai-camera-challan", "/blog/how-to-check-bike-challan-online-punjab", "/m-tag-registration"],
};

export default page;

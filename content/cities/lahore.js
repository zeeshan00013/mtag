/*
  Primary keyword: e challan check lahore
  Secondary: online bike challan check lahore, lahore traffic challan, lahore safe city challan,
             cto lahore challan, e challan lahore online
  TODO(owner): add the verified CTO Lahore office address/phone from the Punjab Police site.
*/
const page = {
  slug: "lahore",
  path: "/e-challan-check/lahore",
  challan: true,
  breadcrumb: "Lahore",
  title: "E-Challan Check Lahore: Safe City Traffic Fines Online",
  description:
    "E-challan check Lahore guide: check online by vehicle number on the PSCA portal, Lahore camera hotspots, bike challans and how to contest a wrong one.",
  h1: "E-Challan Check Lahore: Safe City Challans Online",
  image: { src: "/images/lahore-e-challan-check.webp", alt: "E-challan check Lahore Safe City camera challan online" },
  portals: ["pscaEchallan", "punjabPolice"],
  intro: `**Quick answer:** For an e-challan check, Lahore drivers should open the PSCA portal (**echallan.psca.gop.pk**) and enter your vehicle number and the owner's CNIC. Lahore is where Punjab's e-challan system started in **2018**, so it has the most cameras and the longest-running enforcement in the province.

If you ride a bike or drive in Lahore every day, a monthly check is a good habit. This page covers the Lahore-specific things to know: where challans are common, how to check online, and who to contact.

{{portalButtons}}`,
  sections: [
    {
      title: "E-challan check Lahore: step by step",
      body: `1. Open [echallan.psca.gop.pk](https://echallan.psca.gop.pk/).
2. Enter your registration number. Lahore numbers often start with **LE**, e.g. LEA, LEB, LEC.
3. Enter the registered owner's CNIC and search.
4. Open each challan to see the photo, location and fine.

{{vehicleHelper}}

The same portal shows challans from other Punjab cities too, so if you drove to Faisalabad or Rawalpindi recently, those will appear in the same list.`,
    },
    {
      title: "Lahore's e-challan history in brief",
      body: `- **2018:** PSCA launched the e-challan system in Lahore, and citizens could view and print fines online ([Dawn](https://www.dawn.com/news/1440313); [ProPakistani](https://propakistani.pk/2018/10/22/you-can-now-view-and-print-fines-from-e-challan-system-in-lahore/)).
- **Later:** an online **review** feature was added so drivers could contest wrong challans with photos ([APP](https://www.app.com.pk/?p=1053678)).
- **2025–26:** the system was expanded to many more districts, and Punjab raised fines under the Motor Vehicles Ordinance amendments.

Because Lahore's system is the oldest, many drivers have **old unpaid challans** they forgot about. These matter when you sell or transfer a vehicle.`,
    },
    {
      title: "Where Lahore drivers get challans most",
      body: `Lahore's busiest corridors have the heaviest camera coverage at signals and junctions. Riders and drivers commonly report challans on and around:

- **Canal Road:** signal jumping at underpasses and lane changes on solid lines.
- **Mall Road and Jail Road:** signal and stop-line violations at busy junctions.
- **Ferozepur Road and the Metro Bus corridor:** lane misuse and wrong-way riding on service roads.
- **Main Boulevard Gulberg and Liberty area:** stop-line violations and parking-related stops by wardens.

The main causes are the same everywhere: **no helmet**, **red signal**, **wrong way**. In Lahore's dense traffic, though, stopping on the zebra crossing is especially common. Wait behind the white line.`,
    },
    {
      title: "Online bike challan check in Lahore",
      body: `Motorcyclists make up a huge share of Lahore's traffic, and helmet challans are the most common camera challan for them. To check a bike challan in Lahore, use exactly the same portal and steps as above, with your bike's number. Full bike-specific tips are in our [bike challan check](/bike-challan-check) guide.

> **Lahore tip:** A helmet hanging from your mirror or arm still counts as no helmet in a camera photo. Wear it, strap closed.`,
    },
    {
      title: "Who to contact in Lahore",
      body: `- **For a wrong camera challan:** use the online review on the PSCA portal first. It's faster than visiting an office. See [how to contest a wrong e-challan](/blog/how-to-contest-wrong-e-challan).
- **For warden (paper) challans, licences and traffic matters:** City Traffic Police Lahore, headed by the Chief Traffic Officer (CTO). Find the current office address and phone on the [Punjab Police website](https://punjabpolice.gov.pk/).
- **Emergency:** dial 15.`,
    },
  ],
  faqs: [
    { q: "How do I check my e-challan in Lahore?", a: "Go to the PSCA portal at echallan.psca.gop.pk, enter your vehicle number and the registered owner's CNIC, and search. All camera challans from Lahore appear with a photo, time, place and fine. It's free and works on your phone." },
    { q: "Is there a separate e-challan website for Lahore?", a: "No. Lahore uses the same PSCA e-challan portal as the rest of Punjab. One search shows challans from Lahore and other Punjab cities where cameras are active." },
    { q: "When did e-challan start in Lahore?", a: "PSCA launched e-challans in Lahore in 2018, when citizens first became able to view and print their fines online. Lahore therefore has the oldest and widest camera coverage in Punjab." },
    { q: "How do I check a bike challan in Lahore online?", a: "Use the same PSCA portal with your motorcycle's registration number and the owner's CNIC. Most Lahore bike challans are for no helmet, signal violation or wrong-way riding. Open the challan to see the photo before paying." },
    { q: "Where is the CTO Lahore office?", a: "City Traffic Police Lahore is headed by the Chief Traffic Officer. Office locations and phone numbers can change, so please get the current address from the official Punjab Police website. For camera challans, the online review is usually quicker." },
    { q: "I have an old Lahore challan from years ago. Do I still need to pay?", a: "Unpaid challans generally remain on record and can cause trouble during vehicle transfer or resale. Check the portal, and either pay or request a review if it's wrong. Don't assume old challans have expired." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "Punjab Police (official)", href: "https://punjabpolice.gov.pk/" },
    { label: "Dawn: e-challan portal launched in Lahore", href: "https://www.dawn.com/news/1440313" },
  ],
  related: ["/e-challan-check", "/punjab-e-challan-check", "/bike-challan-check", "/ai-camera-challan", "/e-challan-check/faisalabad"],
};

export default page;

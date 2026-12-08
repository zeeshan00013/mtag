/*
  Primary keyword: mtag requirements
  Secondary: m tag documents required, m tag requirements islamabad, m-tag registration documents,
             m tag for bike requirements
*/
const page = {
  path: "/mtag-requirements",
  title: "M-Tag Requirements: Documents Checklist for Bike & Car",
  description:
    "M-Tag requirements checklist: CNIC, registration document, vehicle condition and special cases (open letter, company vehicle). Avoid rejection.",
  h1: "M-Tag Requirements: Documents You Need",
  breadcrumb: "M-Tag Requirements",
  image: { src: "/images/m-tag-requirements-documents.webp", alt: "M-Tag requirements documents checklist CNIC and registration" },
  intro: `**Quick answer:** The main **M-Tag requirements** are the **owner's original CNIC**, the **vehicle registration document** (book or smart card), and the **vehicle itself**, with a proper number plate. Officials have said owners need their registration documents along with their national identity card.

Most rejections happen because of a small mismatch: the bike not transferred, a photocopy instead of the original, or engine numbers that don't match. Use this checklist before you leave home.`,
  sections: [
    {
      title: "MTag requirements: basic documents checklist",
      body: `| Item | Original or copy? | Why it's needed |
|---|---|---|
| Owner's CNIC | **Original** + 1 photocopy | Confirms the owner's identity |
| Registration book / smart card | **Original** + 1 photocopy | Links the vehicle to the owner |
| The vehicle (bike or car) | Bring it | The sticker is fixed on it |
| Proper number plate | Fitted on the vehicle | Must match the registration |
| Mobile number registered on owner's CNIC | Have the phone with you | For any SMS confirmation |

> Requirements can change. If you're unsure, confirm with the centre before you go. See [M-Tag centers](/m-tag-centers).`,
    },
    {
      title: "Special cases",
      body: `### Bike bought on "open letter" (not transferred)
The registration is still in the **previous owner's** name. The M-Tag is linked to the registered owner, so you'll usually need to **complete the transfer first**, or have the registered owner involved. This also protects you from receiving their old [challans](/bike-challan-check).

### Company or office vehicle
Bring an **authority letter on company letterhead**, a copy of the company's registration document, and the driver's CNIC. Ask the centre in advance what format they accept.

### Vehicle registered outside Islamabad (e.g. Punjab)
Out-of-city vehicles that enter Islamabad also need an M-Tag. Bring your provincial registration document and CNIC. Rawalpindi riders, see [M-Tag registration](/m-tag-registration#m-tag-registration-for-rawalpindi-riders).

### Engine changed
If the engine number on your bike no longer matches the registration book, **update the record at Excise first**. Otherwise verification will fail.`,
    },
    {
      title: "Vehicle condition requirements",
      body: `- **Number plate:** a standard, readable plate. Fancy fonts and missing plates cause problems.
- **Engine and chassis numbers** readable and matching the papers.
- **Clean spot for the sticker:** staff fix the tag in the right place, so don't stick anything there beforehand.
- **Dues cleared:** clear any pending token tax and dues on the vehicle, as outstanding issues can cause delays.`,
    },
    {
      title: "Top reasons M-Tag applications get rejected",
      body: `1. Photocopy brought instead of the **original CNIC**.
2. Vehicle **not transferred** to the applicant.
3. **Engine/chassis number mismatch** with the registration record.
4. **No vehicle** brought to the centre.
5. **Unreadable or non-standard number plate.**

Fix these before your visit and the process is usually quick. Then follow the [M-Tag registration steps](/m-tag-registration).`,
    },
    {
      title: "Quick self-check before you leave home",
      body: `Answer these five questions. If any answer is "no", fix it first and you'll save a wasted trip:

1. Is the vehicle **registered in the name** on the CNIC I'm carrying?
2. Do I have the **original** CNIC and the **original** registration document?
3. Does the **engine number** on the vehicle match the registration book?
4. Is a **standard number plate** fitted and readable?
5. Have I checked that the centre I'm going to is **open today**? ([M-Tag centers](/m-tag-centers))

**Roman Urdu tip:** "Original CNIC aur registration book saath le kar jayein, aur bike bhi." It sounds obvious, but these are the most common reasons people are sent back.`,
    },
  ],
  faqs: [
    { q: "What documents are required for M-Tag?", a: "You need the owner's original CNIC, the original vehicle registration document (book or smart card), a photocopy of each, and the vehicle itself with a proper number plate. Requirements can change, so confirm with the centre before visiting." },
    { q: "Can I get M-Tag on an open letter bike?", a: "Usually you need to complete the transfer first, because the M-Tag is linked to the registered owner's CNIC. Alternatively, the registered owner may need to be involved. Transferring also stops the old owner's challans being linked to you." },
    { q: "Do I need to bring my bike for M-Tag?", a: "Yes. The RFID sticker is fixed on your vehicle at the centre, and staff may also check the engine and chassis numbers. Without the vehicle, the M-Tag can't be installed." },
    { q: "Is a photocopy of CNIC enough for M-Tag?", a: "No. Bring the original CNIC. A photocopy is often required in addition, but on its own it is one of the most common reasons people are sent back." },
    { q: "What do companies need for M-Tag on office vehicles?", a: "Typically an authority letter on company letterhead, a copy of the vehicle registration, and the representative's CNIC. Formats vary, so ask the centre in advance what they accept." },
    { q: "Do Punjab-registered vehicles need M-Tag for Islamabad?", a: "Yes, vehicles entering Islamabad need an M-Tag regardless of where they are registered. Bring your Punjab registration document and CNIC to an Islamabad M-Tag centre." },
  ],
  related: ["/m-tag-registration", "/m-tag-centers", "/what-is-m-tag", "/m-tag-helpline", "/bike-challan-check"],
};

export default page;

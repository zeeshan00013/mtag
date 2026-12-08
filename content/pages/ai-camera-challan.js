/*
  Primary keyword: ai challan
  Secondary: ai challan check, ai challan punjab, camera challan check online,
             e challan punjab online check with picture, e challan review portal, ai chalan
*/
const page = {
  path: "/ai-camera-challan",
  challan: true,
  title: "AI Challan Check: Camera Challan Picture & Review Portal",
  description:
    "What an AI challan is, how Safe City cameras catch violations, how to see your e-challan picture online, and how to contest it on the PSCA review portal.",
  h1: "AI Challan: How Camera Challans Work, the Picture & the Review Portal",
  image: {
    src: "/images/ai-camera-challan-safe-city-punjab.webp",
    alt: "AI challan from a Safe City camera in Punjab with photo evidence",
  },
  portals: ["pscaEchallan", "psca"],
  intro: `**Quick answer:** An **AI challan** is an e-challan created when a Safe City camera's software detects a violation, such as no helmet or crossing a red signal, and reads your number plate automatically. You can see the **camera picture** by opening the challan on the PSCA portal, and you can contest a wrong one through its **online review** feature.

Punjab's AI-based system is reported to cover 24 districts and 19 types of violation. Here's what that means for you, and what to do if the camera got it wrong.

{{portalButtons}}`,
  sections: [
    {
      title: "How an AI challan is made",
      body: `1. **Detection:** cameras at signals and junctions record traffic. Software flags possible violations, e.g. a rider without a helmet or a car past the stop line.
2. **Plate reading:** automatic number plate recognition (ANPR) reads the plate from the image.
3. **Matching:** the plate is matched with the vehicle registration record and its owner.
4. **Challan issued:** an e-challan is created with the photo, time, place and fine. It appears on the portal and may be sent to the owner.

Because the challan goes to the **registered owner**, an unregistered transfer, a dirty plate or a cloned plate can send a challan to the wrong person. That's why the picture matters.`,
    },
    {
      title: "Check your camera challan online with picture",
      body: `1. Open the [PSCA e-challan portal](https://echallan.psca.gop.pk/).
2. Enter your vehicle number and the owner's CNIC.
3. Open the challan. The **picture** is shown with the challan details.
4. Zoom in and check: is it your plate? Your model? Your colour? Is the violation clearly visible?

{{vehicleHelper}}`,
    },
    {
      title: "What AI cameras commonly catch",
      body: `PSCA has said the system enforces **19 categories** of violations ([Daily Times](https://dailytimes.com.pk/1416374/punjab-expands-ai-based-digital-traffic-enforcement-to-24-districts/)). The ones that hit ordinary drivers and riders most often are:

| Violation | Who gets it most |
|---|---|
| No helmet | Motorcyclists |
| Red signal / stop-line violation | Bikes and cars |
| Wrong-way driving | Bikes on service roads |
| No seat belt / phone use | Car drivers |
| Lane violation | Cars, rickshaws |
| Over-speeding (where speed cameras exist) | Cars |

See amounts on the [challan fines list](/challan-fines-list).`,
    },
    {
      title: "The e-challan review portal: contest a wrong AI challan",
      body: `PSCA added an online **review** feature to the e-challan site. You can file a complaint, upload supporting images and ask for the challan to be reviewed ([APP](https://www.app.com.pk/?p=1053678); [ARY News](https://arynews.tv/motorists-can-challenge-incorrect-e-challans-online-in-punjab)).

### Good reasons to request a review
- The picture shows a **different vehicle** (wrong model, colour or type).
- The plate was **misread**, e.g. 8 read as B, or 0 as D.
- Your plate is being **used on another vehicle** (cloned plate).
- You **sold the vehicle** before the challan date, and have proof.
- The picture doesn't actually show a violation.

### Proof to upload
- Clear photo of your vehicle and number plate
- Registration book / smart card
- Sale agreement or transfer papers (if sold)
- Anything showing you were elsewhere, if relevant

> **Tip:** Write one short, clear paragraph: what's wrong, and which document proves it. Save your complaint number.`,
    },
    {
      title: "Is an AI challan legally valid?",
      body: `Yes. E-challans issued through the official system are enforceable fines in Punjab. The camera picture is the evidence. If you disagree, the right route is the **official review process**, not ignoring the challan. Ignored challans can cause problems at vehicle transfer, licence renewal and under the stricter 2025 rules.`,
    },
  ],
  faqs: [
    { q: "What is an AI challan?", a: "An AI challan is an electronic traffic fine created when Safe City camera software detects a violation and reads your number plate automatically. It is issued to the registered owner with a photo, time and place, and appears on the official PSCA portal like any other e-challan." },
    { q: "How can I see my e-challan picture?", a: "Open the PSCA e-challan portal, enter your vehicle number and the owner's CNIC, and open the challan. The camera image is normally shown with the challan details. Zoom in to check the plate, vehicle model and the violation itself." },
    { q: "What is the e-challan review portal?", a: "It's the review feature on PSCA's official e-challan website. You can contest a challan you believe is wrong by explaining the problem and uploading proof, such as your registration book or a photo of your actual vehicle." },
    { q: "Can an AI camera make a mistake?", a: "Yes. Plates can be misread, especially when dirty, bent or non-standard, and cloned plates exist. That's why each challan includes a picture and why there is a review process. Always check the photo before paying." },
    { q: "Should I pay the challan while my review is pending?", a: "Generally no. Paying usually closes the challan, which may end your review. Wait for the decision. If your review is rejected, pay before the due date shown on the challan." },
    { q: "Is 'AI chalan' different from 'AI challan'?", a: "No, 'chalan' is just another spelling. Both mean a camera-generated e-challan. You check and contest it on the same official PSCA portal." },
    { q: "Do AI cameras work at night?", a: "Safe City systems are designed to operate around the clock, and many violations are captured in the evening and at night. Don't assume a quiet road at night means no camera." },
  ],
  sources: [
    { label: "PSCA e-challan portal (official)", href: "https://echallan.psca.gop.pk/" },
    { label: "APP: PSCA launches online e-challan review feature", href: "https://www.app.com.pk/?p=1053678" },
    { label: "Punjab Safe Cities Authority (official)", href: "https://psca.gop.pk/" },
  ],
  related: ["/e-challan-check", "/blog/how-to-contest-wrong-e-challan", "/blog/e-challan-check-with-picture-punjab", "/punjab-e-challan-check", "/challan-fines-list"],
};

export default page;

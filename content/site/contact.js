/*
  Primary keyword: contact
  TODO(owner): confirm the mailbox in lib/site.js exists and add a WhatsApp number there.
*/
import { SITE } from "@/lib/site";

const page = {
  path: "/contact",
  title: "Contact Us | MTag Bike Islamabad",
  description:
    "Contact MTag Bike Islamabad to report a mistake or suggest a guide. We can't check challans or change M-Tag records; use official portals for that.",
  h1: "Contact Us",
  intro: `Found a mistake, an outdated fine or a broken link? Want us to cover a topic? Email us at **[${SITE.email}](mailto:${SITE.email})**. We read every message.

> **Please note:** we're an independent guide. We **can't** check your challan, cancel a challan, or change your M-Tag. For those, use the official portals and helplines listed below.`,
  sections: [
    {
      title: "What we can help with",
      body: `- Corrections to anything on our website (please include a source link if you have one)
- Suggestions for new guides or cities
- Questions about how to use our guides`,
    },
    {
      title: "Where to go for official help",
      body: `| You need | Go to |
|---|---|
| Check or contest a Punjab e-challan | [PSCA e-challan portal](https://echallan.psca.gop.pk/) |
| Islamabad challan | [Islamabad Police](https://islamabadpolice.gov.pk/) |
| M-Tag problem / stolen tag | [M-Tag helpline guide](/m-tag-helpline) |
| Emergency | Dial **15** |`,
    },
    {
      title: "Privacy",
      body: `**Never send us your CNIC, bank details or OTPs.** We don't need them and won't ask for them. See our [privacy policy](/privacy-policy).`,
    },
  ],
  related: ["/about", "/m-tag-helpline", "/e-challan-check"],
};

export default page;

/*
  TODO(owner): review with your own advisor; update if you add analytics, ads (AdSense) or a contact form.
*/
import { SITE } from "@/lib/site";

const page = {
  path: "/privacy-policy",
  title: "Privacy Policy | MTag Bike Islamabad",
  description:
    "Privacy policy for MTag Bike Islamabad: what data we collect, cookies, advertising, third-party links and how to contact us.",
  h1: "Privacy Policy",
  intro: `This policy explains what information **${SITE.name}** ("we") collects when you use ${SITE.url.replace("https://", "")}, and how it's used. In short: **we don't ask for your CNIC, we don't store challan data, and the vehicle-number helper runs only in your browser.**`,
  sections: [
    {
      title: "Information we don't collect",
      body: `- The **vehicle number helper** formats your number plate inside your browser. What you type is **not sent to us or stored**.
- We never ask for your **CNIC**, bank details, OTPs or passwords.
- We have **no access** to government challan or M-Tag records.`,
    },
    {
      title: "Information collected automatically",
      body: `Like most websites, our hosting provider may record standard technical data (such as IP address, browser type, pages visited and time of visit) in server logs for security and performance. If we add analytics, it will be used only to understand which guides are useful, in aggregate.`,
    },
    {
      title: "Cookies and advertising",
      body: `We may show ads through **Google AdSense** or similar networks. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. You can opt out of personalised advertising in [Google Ads Settings](https://adssettings.google.com/). You can also block or delete cookies in your browser settings.`,
    },
    {
      title: "Emails you send us",
      body: `If you email us, we use your email address and message only to reply and to improve our content. We don't sell or share them.`,
    },
    {
      title: "Links to other websites",
      body: `We link to official government portals and news sources. Those sites have their own privacy policies; we're not responsible for their content or practices.`,
    },
    {
      title: "Children",
      body: `This site is meant for vehicle owners and drivers. We don't knowingly collect personal information from children.`,
    },
    {
      title: "Changes and contact",
      body: `We may update this policy; the "Last updated" date above will change. Questions: [${SITE.email}](mailto:${SITE.email}).`,
    },
  ],
};

export default page;

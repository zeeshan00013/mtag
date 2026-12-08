import { SITE } from "@/lib/site";

const page = {
  path: "/terms",
  title: "Terms of Use | MTag Bike Islamabad",
  description:
    "Terms of use for MTag Bike Islamabad: acceptable use, accuracy of information, external links, limitation of liability and changes to these terms.",
  h1: "Terms of Use",
  intro: `By using **${SITE.url.replace("https://", "")}** you agree to these terms. If you don't agree, please don't use the site.`,
  sections: [
    {
      title: "About the service",
      body: `We provide free, independent information about e-challans and M-Tag in Pakistan. We are not a government website and we don't provide any government service. See the [disclaimer](/disclaimer).`,
    },
    {
      title: "Accuracy",
      body: `We work to keep content accurate and show a "Last updated" date on every page, but information may be incomplete or out of date. You are responsible for checking details with the official authority before relying on them.`,
    },
    {
      title: "Acceptable use",
      body: `- Don't copy our content in bulk or republish it as your own.
- Don't try to disrupt, hack or overload the website.
- Don't use the site for anything unlawful.`,
    },
    {
      title: "Content and copyright",
      body: `Text, graphics and design on this site belong to ${SITE.name} unless stated otherwise. You may share links to our pages and quote short parts with a link back.`,
    },
    {
      title: "External links",
      body: `Links to other websites are provided for convenience. We don't control them and aren't responsible for their content.`,
    },
    {
      title: "Limitation of liability",
      body: `To the extent allowed by law, ${SITE.name} is not liable for any loss arising from use of this website or reliance on its information, including fines, penalties or missed deadlines.`,
    },
    {
      title: "Changes",
      body: `We may update these terms. Continued use after changes means you accept them. Questions: [${SITE.email}](mailto:${SITE.email}).`,
    },
  ],
};

export default page;

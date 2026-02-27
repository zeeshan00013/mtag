export const metadata = {
  title: "M-Tag Latest News & Updates | Islamabad 2026",
  description:
    "Read the latest updates about Islamabad's M-Tag enforcement campaign, registration progress, and official announcements.",
  alternates: { canonical: "https://www.mtagbikeislamabad.pk/news-updates" },
};

export default function Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Latest News & Updates</h1>

      <p className="leading-7 text-gray-700 mb-4">
        Islamabad's Excise Department reports that over 2,000 motorcycles have
        already been registered in the second phase of the{" "}
        <a href="https://mtagbikeislamabad.pk">M-Tag </a> campaign. As the
        February 28 deadline approaches, registration centers are witnessing
        increased footfall.
      </p>

      <ul className="list-disc list-inside leading-7 text-gray-700 space-y-2">
        <li>M-Tag centers will remain open on weekends and holidays.</li>
        <li>Additional staff deployed to reduce waiting time.</li>
        <li>Enforcement teams will begin strict checking from March 1.</li>
        <li>Motorcycles without M-Tag will be impounded immediately.</li>
        <li>Authorities urge citizens to avoid last-minute rush.</li>
      </ul>
    </div>
  );
}

"use client";

export default function FAQ() {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
        Frequently Asked Questions
      </h2>

      <div className="mt-6 space-y-4">
        <div className="border rounded-lg px-4 py-3">
          <h3 className="font-semibold">
            How does PSCA detect traffic violations?
          </h3>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Violations are detected using ANPR cameras, AI-driven monitoring,
            and HD surveillance systems operating 24/7 across major Punjab
            cities.
          </p>
        </div>

        <div className="border rounded-lg px-4 py-3">
          <h3 className="font-semibold">Can I dispute a wrong E-Challan?</h3>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Yes. You can visit the Traffic Police Office with your CNIC and
            vehicle documents to request a footage review and submit a dispute
            application.
          </p>
        </div>

        <div className="border rounded-lg px-4 py-3">
          <h3 className="font-semibold">
            How long does challan payment take to update?
          </h3>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Most payments update within minutes, but banks may take up to 24
            hours during weekends or public holidays.
          </p>
        </div>

        <div className="border rounded-lg px-4 py-3">
          <h3 className="font-semibold">
            What happens if I don’t pay my challan?
          </h3>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Late fees, excise record blockage, trouble at checkpoints, and in
            severe cases, vehicle impoundment for repeat offenders.
          </p>
        </div>
      </div>
    </section>
  );
}

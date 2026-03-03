import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Punjab E-Challan Check Service | Online Traffic Verification 2026",
  description:
    "Check and verify Punjab E-Challans online. Explore a complete human-friendly guide to PSCA traffic violations, ANPR detection, fine payments, dispute resolution, city-wise challan details, safety practices, and the future of digital enforcement in Punjab.",
  keywords: [
    "Punjab E-Challan",
    "E-Challan Check",
    "PSCA Traffic Challan",
    "Online Traffic Fine Verification",
    "Lahore E-Challan",
    "Motorcycle Challan Punjab",
    "Punjab Safe Cities Authority Challan",
  ],
  alternates: {
    canonical: "https://www.mtagbikeislamabad.pk/e-challan-check",
  },
};

export default function Page() {
  return (
    <div className="text-gray-800">
      {/* HERO SECTION */}
      <section className="bg-green-700 text-white py-16 px-6 rounded-xl shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Punjab E-Challan Check Service
            <span className="block text-yellow-300 mt-2">
              Online Traffic Fine Verification (2026)
            </span>
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            A complete and human-friendly guide to help every driver in Punjab
            understand, check, and manage digital traffic fines. Learn how PSCA
            detects violations, how to view photographic evidence, how to pay
            fines securely, and what to do if you receive an incorrect challan.
            Designed for cars, motorcycles, rickshaws, buses, commercial
            vehicles, and fleet owners across Punjab.
          </p>
        </div>
      </section>
      <section className="bg-green-700 text-white p-6 rounded-xl mt-10 shadow-lg">
        <h2 className="text-3xl font-bold">Check Your Punjab E-Challan</h2>
        <p className="text-white/90 mt-2">
          Enter your vehicle details below to verify pending traffic fines.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="block font-semibold mb-1">Vehicle Number</label>
            <input
              type="text"
              placeholder="ABC-1234"
              className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">CNIC (13 digits)</label>
            <input
              type="number"
              placeholder="3510212345671"
              className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
            />
          </div>

          <Link
            href={"https://www.mtagbikeislamabad.pk"}
            type="submit"
            className="bg-yellow-500 text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 mt-5"
          >
            Check Now
          </Link>
        </form>
      </section>{" "}
      <section className="mt-14">
        <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
          City-Wise Challan Monitoring Map (Punjab)
        </h2>

        <p className="leading-8 mt-4">
          Below is a visual overview of the major cities where PSCA operates
          extensive E-Challan monitoring systems. Each region is equipped with
          AI-powered ANPR cameras, speed tracking zones, and high-accuracy
          surveillance.
        </p>

        <div className="mt-6 flex justify-center">
          <Image
            src="/punjab-echallan.png"
            alt="Punjab E-Challan City Map"
            className="rounded-xl shadow-lg w-full md:w-3/4"
            width={400}
            height={500}
          />
        </div>

        <p className="text-center mt-2 text-gray-600 text-sm">
          *Actual system coverage includes Lahore, Rawalpindi, Faisalabad,
          Multan, Sialkot, Gujranwala, and more.
        </p>
      </section>
      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
        {/* SECTION 1 — Evolution of E-Challan */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            The Evolution of Traffic Enforcement in Punjab
          </h2>

          <p className="mt-4 leading-8">
            Traffic enforcement in Punjab has transformed dramatically over the
            past decade. What once depended on handwritten challans, officer
            discretion, and physical stops has now shifted to a highly accurate,
            digital, and transparent system. The Punjab Safe Cities Authority
            (PSCA) introduced a pioneering shift in enforcement by integrating
            thousands of cameras, AI-driven tools, and automated recognition
            systems. These changes have reduced corruption, enhanced road
            safety, increased accountability, and provided citizens with
            foolproof access to violation records.
          </p>
        </section>

        {/* SECTION 2 — Importance of Regular Checking */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Why Checking Your E-Challan Regularly Is Essential
          </h2>

          <p className="mt-4 leading-8">
            Many drivers only discover unpaid challans when renewing
            registration, visiting the excise office, or being stopped at
            highway or motorway checkpoints. Unpaid fines can accumulate
            penalties, cause delays in official processes, or result in
            additional legal action. Checking your challan monthly helps prevent
            unnecessary problems, supports a clean driving profile, and promotes
            responsible road behavior. It is not just a legal formality — it is
            part of modern road safety culture.
          </p>
        </section>

        {/* SECTION 3 — How E-Challans Are Generated */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            How PSCA Generates an E-Challan Automatically
          </h2>

          <p className="mt-4 leading-8">
            The Punjab Safe Cities Authority uses an integrated digital
            ecosystem that combines artificial intelligence, advanced optics,
            and database connectivity. It does not rely on on-road police
            presence. Instead, it uses:
          </p>

          <ul className="list-disc list-inside leading-8">
            <li>High-definition smart cameras placed at major intersections</li>
            <li>ANPR systems that instantly read number plates</li>
            <li>AI-powered violation detection systems</li>
            <li>Real-time comparison with excise registration records</li>
            <li>Automatic evidence storage for citizen review</li>
          </ul>

          <p className="mt-4 leading-8">
            These systems operate 24/7, ensuring that every recorded violation
            has visual proof. This minimizes disputes and standardizes
            enforcement across all major cities — regardless of traffic police
            presence.
          </p>
        </section>

        {/* SECTION 4 — Common Violations */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Most Common Violations That Generate E-Challans
          </h2>

          <p className="mt-4 leading-8">
            E-Challans are typically issued for serious or repeated offenses
            that directly contribute to accidents or traffic jams. These
            include:
          </p>

          <ul className="list-disc list-inside leading-8">
            <li>Crossing the stop line during a red signal</li>
            <li>Driving over the speed limit in controlled zones</li>
            <li>Parking in prohibited or high-traffic areas</li>
            <li>Cutting lanes or improper merging</li>
            <li>Using a mobile phone behind the wheel</li>
            <li>Driving without a seatbelt or helmet</li>
            <li>Illegal U-turns in signalized corridors</li>
          </ul>

          <p className="mt-4 leading-8">
            These violations are not just legal infractions — they represent
            safety risks that endanger others on the road.
          </p>
        </section>

        {/* SECTION 5 — How to Check E-Challan */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            How to Perform an Online E-Challan Check (Step-by-Step)
          </h2>

          <p className="mt-4 leading-8">You can check E-Challans using:</p>

          <ol className="list-decimal list-inside leading-8 space-y-2">
            <li>Vehicle registration number + CNIC</li>
            <li>Vehicle registration number + chassis number</li>
            <li>SMS alerts from PSCA (if available)</li>
            <li>Manual search through periodic verification</li>
          </ol>

          <p className="mt-4 leading-8">
            The system retrieves all available records within seconds,
            displaying violations, fines, dates, locations, and evidence photos.
          </p>
        </section>

        {/* SECTION 6 — Challan Result Breakdown */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Understanding Your E-Challan Results
          </h2>

          <p className="mt-4 leading-8">A typical E-Challan record includes:</p>

          <ul className="list-disc list-inside leading-8">
            <li>Date and exact time of violation</li>
            <li>Intersection, road name, or neighborhood</li>
            <li>Traffic rule that was broken</li>
            <li>Fine amount and additional charges</li>
            <li>Evidence photos from PSCA cameras</li>
          </ul>

          <p className="mt-4 leading-8">
            The photographic evidence helps avoid confusion or false claims by
            showing the exact moment of violation.
          </p>
        </section>

        {/* SECTION 7 — Payment Methods */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            How to Pay Your E-Challan in Punjab
          </h2>

          <p className="mt-4 leading-8">You can pay your challan using:</p>

          <ul className="list-disc list-inside leading-8">
            <li>JazzCash app (using PSID)</li>
            <li>Easypaisa challan payment</li>
            <li>Banking mobile apps</li>
            <li>ATM machines</li>
            <li>Over-the-counter bank payment</li>
          </ul>

          <p className="mt-4 leading-8">
            Payments reflect in the PSCA system after bank confirmation, usually
            within minutes.
          </p>
        </section>

        {/* SECTION 8 — Penalties for Ignoring Challans */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            What Happens If You Ignore an E-Challan?
          </h2>

          <p className="mt-4 leading-8">
            Ignoring a challan can cause escalating penalties, including:
          </p>

          <ul className="list-disc list-inside leading-8">
            <li>Additional late fees</li>
            <li>Excise record blockage</li>
            <li>Vehicle registration delays</li>
            <li>Trouble at motorway or checkpoints</li>
            <li>Potential vehicle impoundment for repeat offenders</li>
          </ul>
        </section>

        {/* SECTION 9 — City Wise Monitoring */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            City-Wise E-Challan Monitoring in Punjab
          </h2>

          <p className="mt-4 leading-8">
            Enforcement varies across Punjab. Here is a city-wise overview:
          </p>

          <ul className="list-disc list-inside leading-8">
            <li>
              <strong>Lahore:</strong> Largest PSCA grid with 10,000+ cameras
            </li>
            <li>
              <strong>Rawalpindi:</strong> Murree Road & Faizabad hotspots
            </li>
            <li>
              <strong>Faisalabad:</strong> Canal Road & Jhang Road violations
            </li>
            <li>
              <strong>Multan:</strong> Bosan Road AI-monitored lanes
            </li>
            <li>
              <strong>Gujranwala:</strong> GT Road traffic detection
            </li>
            <li>
              <strong>Sialkot:</strong> Airport Road & Kashmir Road corridors
            </li>
          </ul>
        </section>

        {/* SECTION 10 — Dispute Resolution */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            How to Dispute a Wrong E-Challan (Your Legal Rights)
          </h2>

          <p className="mt-4 leading-8">
            If you believe your challan is incorrect, you can:
          </p>
          <ul className="list-disc list-inside leading-8">
            <li>Request footage review at Traffic Police Office</li>
            <li>Submit a dispute application</li>
            <li>Provide CNIC and vehicle proof</li>
            <li>Request camera verification for clarity</li>
          </ul>
        </section>

        {/* SECTION 11 — Psychology Behind Violations */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Why Drivers Break Traffic Rules (Behavior Psychology)
          </h2>

          <p className="mt-4 leading-8">Many violations occur due to:</p>

          <ul className="list-disc list-inside leading-8">
            <li>Impatience at traffic signals</li>
            <li>Habitual speeding</li>
            <li>Using shortcuts to save time</li>
            <li>Distraction from mobile phones</li>
            <li>Misjudging lane flows</li>
          </ul>
        </section>

        {/* SECTION 12 — Safety Best Practices */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Best Driving Practices to Avoid Challans
          </h2>

          <ul className="list-disc list-inside leading-8 mt-4">
            <li>Follow lane markings</li>
            <li>Respect traffic signals</li>
            <li>Keep number plates visible and clean</li>
            <li>Wear helmets and seatbelts</li>
            <li>Use hands-free calling</li>
            <li>Avoid sudden lane changes</li>
          </ul>
        </section>

        {/* SECTION 13 — Future of Traffic Enforcement */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            The Future of Traffic Enforcement in Punjab
          </h2>

          <ul className="list-disc list-inside leading-8 mt-4">
            <li>Mobile apps with smart violation alerts</li>
            <li>Predictive AI warning drivers before violations</li>
            <li>Enhanced accident hotspot detection</li>
            <li>Integration with insurance risk profiles</li>
            <li>Real-time dashboard for fleet managers</li>
          </ul>
        </section>

        <section className="bg-green-700 text-white p-6 rounded-xl mt-10 shadow-lg">
          <h2 className="text-3xl font-bold">Check Your Punjab E-Challan</h2>
          <p className="text-white/90 mt-2">
            Enter your vehicle details below to verify pending traffic fines.
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block font-semibold mb-1">Vehicle Number</label>
              <input
                type="text"
                placeholder="ABC-1234"
                className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                CNIC (13 digits)
              </label>
              <input
                type="number"
                placeholder="3510212345671"
                className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
              />
            </div>

            <Link
              href={"https://www.mtagbikeislamabad.pk"}
              type="submit"
              className="bg-yellow-500 text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 mt-5"
            >
              Check Now
            </Link>
          </form>
        </section>
        {/* SECTION 14 — Conclusion */}
        <section>
          <h2 className="text-3xl font-bold bg-green-700 text-white px-4 py-2 rounded">
            Conclusion — A Safer, Smarter Punjab
          </h2>

          <p className="mt-4 leading-8">
            The Punjab E-Challan system is a digital safety framework that helps
            reduce accidents, improve driver discipline, and enhance road
            transparency. Whether you are a student rider, family car owner,
            delivery rider, long-distance driver, or business fleet operator,
            checking your challan regularly protects your driving record and
            helps build a safer community for all.
          </p>

          <p className="mt-4 leading-8 font-semibold text-green-700">
            Check your E-Challan today — stay informed, stay compliant, and
            contribute to a safer Punjab for everyone.
          </p>
        </section>
      </div>
    </div>
  );
}

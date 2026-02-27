export const metadata = {
  title: "What is M-Tag? | Islamabad Motorcycle Electronic Tagging System",
  description:
    "A complete explanation of what M-Tag is, why Islamabad made it mandatory for motorcycles, how it works, and how it strengthens citywide digital security.",
  alternates: { canonical: "https://www.mtagbikeislamabad.pk/what-is-mtag" },
};

export default function Page() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* MAIN HEADING */}
      <h1 className="text-3xl font-bold mb-6 bg-green-700 text-white p-3 rounded">
        What is Motorcycle M-Tag in Islamabad?
      </h1>

      <p className="leading-8 text-gray-800 mb-6">
        The **Motorcycle M-Tag** is an electronic RFID-based identification
        sticker introduced by the Islamabad Capital Territory (ICT)
        administration. It allows automated verification, monitoring, and
        tracking of all motorcycles entering or operating within the federal
        capital.
        <br />
        <br />
        The system is part of Islamabad’s upgraded citywide digital surveillance
        network designed to enhance security, reduce crime, regulate movement,
        and create a safer environment for residents and commuters.
        <br />
        <br />
        Until recently, only cars and heavy vehicles were required to use
        digital tags. But due to the rising number of motorcycles and increasing
        security needs, the government expanded the system to include all
        two-wheelers. Now, every motorcycle entering Islamabad must have a
        **digitally verified M-Tag**, especially from **March 1, 2026**, when
        strict enforcement begins.
      </p>

      {/* PURPOSE SECTION */}
      <h2 className="text-2xl font-bold mt-10 mb-4 bg-green-700 text-white p-3 rounded">
        What Is the Purpose of the Motorcycle M-Tag System?
      </h2>

      <p className="leading-8 text-gray-800 mb-6">
        The main purpose of the M-Tag system is to establish **digital security,
        identification accuracy, and smooth traffic management**. Islamabad sees
        thousands of motorcycles entering daily from Rawalpindi and nearby
        regions. Manual verification was slow, inconsistent, and ineffective
        during peak traffic hours.
        <br />
        <br />
        The M-Tag solves this problem by enabling automated verification at
        checkpoints. When a motorcycle passes through an entry gate, the scanner
        instantly detects the RFID sticker and displays the motorcycle’s
        verified information in less than a second.
        <br />
        <br />
        This helps law enforcement agencies:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>Identify unregistered or illegal motorcycles</li>
        <li>Prevent entry of stolen or suspicious vehicles</li>
        <li>Stop motorcycles used in illegal or criminal activities</li>
        <li>Track movement patterns when needed for investigation</li>
        <li>Reduce delays at checkpoints and improve traffic flow</li>
      </ul>

      <p className="leading-8 text-gray-800 mb-6">
        Motorcycles are fast, flexible, and widely used, which makes them
        difficult to monitor through traditional methods. The M-Tag creates a
        secure, digital identity that connects each motorcycle to its rightful
        owner — making Islamabad safer and easier to manage.
      </p>

      {/* HOW IT WORKS SECTION */}
      <h2 className="text-2xl font-bold mt-10 mb-4 bg-green-700 text-white p-3 rounded">
        How Does the M-Tag System Work?
      </h2>

      <p className="leading-8 text-gray-800 mb-6">
        The Motorcycle M-Tag uses **RFID (Radio Frequency Identification)**
        technology. It is a small sticker installed on the motorcycle, usually
        near the headlight or front panel. Each tag contains a unique encoded
        number linked directly to the Excise & Taxation Department’s central
        database.
        <br />
        <br />
        When a motorcycle passes through a scanning lane, the system instantly:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>Reads the RFID number</li>
        <li>Matches it with official records</li>
        <li>Verifies ownership and registration details</li>
        <li>Checks if the motorcycle is legally allowed to enter Islamabad</li>
        <li>Flags any suspicious or illegal vehicles</li>
      </ul>

      <p className="leading-8 text-gray-800 mb-6">
        The key advantage is speed — the system processes a motorcycle
        verification in **less than 1 second**, even during heavy traffic. This
        reduces lines, prevents arguments at checkpoints, and ensures riders
        move efficiently through the city.
      </p>

      {/* WHY IMPORTANT SECTION */}
      <h2 className="text-2xl font-bold mt-10 mb-4 bg-green-700 text-white p-3 rounded">
        Why Is the M-Tag System So Important for Islamabad?
      </h2>

      <p className="leading-8 text-gray-800 mb-6">
        The federal capital faces unique security challenges. Many high-security
        institutions, embassies, and government buildings are located here,
        making it necessary to control and monitor vehicle movement.
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>Motorcycles are often used in crimes due to mobility and speed</li>
        <li>Unregistered or duplicate number plates are common</li>
        <li>
          Stolen motorcycles frequently escape into the capital undetected
        </li>
        <li>Manual checking is slow and unreliable</li>
      </ul>

      <p className="leading-8 text-gray-800 mb-6">
        The M-Tag system resolves these issues by creating a **digital security
        shield** around the city. Riders who follow the rules pass smoothly
        through checkpoints, while suspicious vehicles are flagged instantly.
      </p>

      {/* BENEFITS SECTION WITH CARDS */}
      <h2 className="text-2xl font-bold mt-10 mb-4 bg-green-700 text-white p-3 rounded">
        Key Benefits of the Motorcycle M-Tag
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            ✔ Faster Checkpoints
          </h3>
          <p className="text-gray-800 leading-7">
            Riders with M-Tag don’t experience long delays at police or Excise
            checkposts. The RFID system detects and approves the motorcycle
            instantly.
          </p>
        </div>

        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            ✔ Stronger Security
          </h3>
          <p className="text-gray-800 leading-7">
            Stolen, unregistered, or illegally modified motorcycles are detected
            immediately at entry points, reducing crime and improving city
            safety.
          </p>
        </div>

        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            ✔ Accurate Digital Records
          </h3>
          <p className="text-gray-800 leading-7">
            All motorcycle data is stored digitally, eliminating errors, fraud,
            and duplicate registrations — a major improvement over manual
            systems.
          </p>
        </div>

        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            ✔ Easier City Management
          </h3>
          <p className="text-gray-800 leading-7">
            Authorities can manage heavy traffic, emergency routes, and
            high-security zones more effectively using verified entries only.
          </p>
        </div>
      </div>

      {/* FINAL SECTION */}
      <h2 className="text-2xl font-bold mt-12 mb-4 bg-green-700 text-white p-3 rounded">
        Final Thoughts: Why Every Rider Needs an M-Tag
      </h2>

      <p className="leading-8 text-gray-800 mb-10">
        The M-Tag system is more than a sticker — it is Islamabad’s transition
        toward a modern, secure, and digitally managed traffic ecosystem. Riders
        without an M-Tag may face delays, fines, strict checkpoints, and even
        impoundment once enforcement begins.
        <br />
        <br />
        Installing an M-Tag takes **less than 10 minutes** and ensures
        stress-free travel throughout Islamabad.
        <br />
        <br />
        If you ride a motorcycle in or around the capital, getting an M-Tag is
        not just a requirement — it is your responsibility for safer, smoother
        commuting.
      </p>
    </div>
  );
}

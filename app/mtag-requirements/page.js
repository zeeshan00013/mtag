export const metadata = {
  title: "M-Tag Requirements | Documents Needed for Motorcycle M-Tag",
  description:
    "Complete list of documents, eligibility rules, verification guidelines, and legal requirements needed to apply for motorcycle M-Tag registration in Islamabad.",
  alternates: {
    canonical: "https://www.mtagbikeislamabad.pk/mtag-requirements",
  },
};

export default function Page() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* MAIN HEADING */}
      <h1 className="text-3xl font-bold mb-6 bg-green-700 text-white p-3 rounded">
        Complete Requirements for Motorcycle M-Tag Registration in Islamabad
      </h1>

      <p className="text-gray-800 leading-8 mb-6">
        To enter or travel inside Islamabad after **March 1, 2026**, every
        motorcycle must have a valid **M-Tag** installed and verified. The
        Islamabad Capital Territory (ICT) administration has made M-Tag
        mandatory for all motorcyclists for security, monitoring, and digital
        identification.
        <br />
        <br />
        This page explains all **required documents**, **eligibility criteria**,
        **verification rules**, **ownership conditions**, and the **common
        reasons applications get rejected**. Our goal is to help every rider
        prepare **complete and correct documents** so the M-Tag is issued
        smoothly without delays, penalties, or rejections.
      </p>

      {/* REQUIRED DOCUMENTS */}
      <h2 className="text-2xl font-bold mt-10 mb-4 bg-green-700 text-white p-3 rounded">
        Required Documents for M-Tag Registration
      </h2>

      <p className="text-gray-800 leading-8 mb-4">
        The Excise & Taxation Department requires all motorcyclists to bring
        complete and original documents for verification. Missing or incorrect
        documents are the number one reason M-Tag applications are rejected.
        Below is the full list of required documents:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>
          <strong>Original CNIC (valid and not expired)</strong>
        </li>
        <li>
          <strong>Motorcycle Registration Book or Smart Card</strong>
        </li>
        <li>
          Ownership proof such as sales deed or transfer letter (if applicable)
        </li>
        <li>
          <strong>Valid mobile number</strong> for verification SMS
        </li>
        <li>
          If applying on someone’s behalf, an{" "}
          <strong>authority letter from owner</strong>
        </li>
        <li>Updated motorcycle number plate matching registration record</li>
        <li>Previous owner’s CNIC copy (required in some transfer cases)</li>
      </ul>

      <p className="text-gray-800 leading-8 mb-6">
        Riders must carry all original documents. Photocopies alone will not be
        accepted because Excise uses **digital NADRA verification** and database
        matching systems.
      </p>

      {/* CARD SECTION */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            Why Original Documents Are Mandatory
          </h3>
          <p className="text-gray-800 leading-7">
            The Excise team must confirm full identity, ownership, and
            registration details. The system blocks any application with
            incomplete information or mismatched data, so original documents
            ensure accuracy and prevent fraud.
          </p>
        </div>

        <div className="p-6 bg-white border border-green-300 rounded-xl shadow">
          <h3 className="text-xl font-bold text-green-700 mb-2">
            Digital CNIC Verification
          </h3>
          <p className="text-gray-800 leading-7">
            Your CNIC is verified through NADRA servers. If the CNIC is expired
            or details do not match the registration book, the M-Tag will not be
            issued until corrections are made.
          </p>
        </div>
      </div>

      {/* ELIGIBILITY RULES */}
      <h2 className="text-2xl font-bold mt-12 mb-4 bg-green-700 text-white p-3 rounded">
        Eligibility Criteria for M-Tag Approval
      </h2>

      <p className="text-gray-800 leading-8 mb-6">
        Not every motorcycle automatically qualifies for M-Tag. The system
        checks multiple legal and technical parameters before issuing approval.
        Below are the detailed eligibility rules every rider must meet:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>Motorcycle must be legally registered in Pakistan</li>
        <li>Registration number must match the number plate</li>
        <li>
          Engine and chassis numbers must match the official Excise record
        </li>
        <li>No FIR or stolen status should exist against the motorcycle</li>
        <li>Ownership must be legally transferred in the Excise database</li>
        <li>All taxes, token fees, and dues must be cleared</li>
      </ul>

      <p className="text-gray-800 leading-8 mb-8">
        If any of these conditions fail, the M-Tag system automatically blocks
        the application until the issue is resolved.
      </p>

      {/* ENGINE & CHASSIS MATCH SECTION */}
      <h2 className="text-2xl font-bold mt-12 mb-4 bg-green-700 text-white p-3 rounded">
        Why Engine & Chassis Matching Is Important
      </h2>

      <p className="text-gray-800 leading-8 mb-6">
        Every motorcycle has a unique engine number and chassis number. These
        numbers must match the official Excise database exactly. Even a small
        typing mistake or unclear stamping may cause:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>M-Tag rejection</li>
        <li>Delay in approval</li>
        <li>Manual inspection</li>
        <li>Additional verification requirements</li>
      </ul>

      <p className="text-gray-800 leading-8 mb-8">
        Many older motorcycles have rusted or faint number stamps, which makes
        verification difficult. In such cases, Excise may require a manual
        inspection or a re-stamping verification report. It’s best to clean and
        review the numbers before visiting the center.
      </p>

      {/* OWNERSHIP RULES */}
      <h2 className="text-2xl font-bold mt-12 mb-4 bg-green-700 text-white p-3 rounded">
        Ownership & Transfer Requirements
      </h2>

      <p className="text-gray-800 leading-8 mb-6">
        One of the most common reasons for M-Tag rejection is **ownership
        mismatch**. Many motorcycle riders do not legally transfer the vehicle
        after purchase. However, the MTAG system only approves motorcycles whose
        ownership is correctly updated in Excise records.
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>
          If the motorcycle is registered to someone else, an authority letter
          is required
        </li>
        <li>Transfer should be fully updated before applying for M-Tag</li>
        <li>
          A photocopy of the previous owner's CNIC may be required in some cases
        </li>
      </ul>

      <p className="text-gray-800 leading-8 mb-8">
        If ownership is not updated, Excise will not issue the M-Tag because the
        system cannot verify legal responsibility of the motorcycle.
      </p>

      {/* COMMON REJECTIONS */}
      <h2 className="text-2xl font-bold mt-12 mb-4 bg-green-700 text-white p-3 rounded">
        Common Reasons M-Tag Applications Get Rejected
      </h2>

      <p className="text-gray-800 leading-8 mb-4">
        Understanding the rejection reasons can save you multiple trips and
        unnecessary frustration. Based on Excise center reports, here are the
        top reasons why applications fail:
      </p>

      <ul className="list-disc list-inside text-gray-800 leading-8 mb-6">
        <li>Expired CNIC or invalid ID information</li>
        <li>Unverified ownership transfer</li>
        <li>Engine/chassis mismatch with database</li>
        <li>Old or fake number plate</li>
        <li>Motorcycle involved in FIR or theft case</li>
        <li>Unpaid token taxes or dues</li>
      </ul>

      <p className="text-gray-800 leading-8 mb-10">
        Before visiting an Excise center, double-check every detail to avoid
        rejection. A well-prepared rider can complete the entire M-Tag process
        in **less than 15 minutes**.
      </p>
    </div>
  );
}

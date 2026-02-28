"use client";

import Link from "next/link";
import { useState } from "react";

export default function SearchForm() {
  const [vehicle, setVehicle] = useState("");
  const [cnic, setCnic] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!vehicle || !cnic) {
      setError("Please enter both Vehicle Number and CNIC.");
      return;
    }

    if (cnic.length !== 13) {
      setError("CNIC must be 13 digits without dashes.");
      return;
    }

    setError("");
    alert("E-Challan lookup feature coming soon!");
  };

  return (
    <section className="bg-green-700 text-white p-6 rounded-xl mt-10 shadow-lg">
      <h2 className="text-3xl font-bold">Check Your Punjab E-Challan</h2>
      <p className="text-white/90 mt-2">
        Enter your vehicle details below to verify pending traffic fines.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-semibold mb-1">Vehicle Number</label>
          <input
            type="text"
            placeholder="ABC-1234"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">CNIC (13 digits)</label>
          <input
            type="number"
            placeholder="3510212345671"
            value={cnic}
            onChange={(e) => setCnic(e.target.value)}
            className="w-full px-4 py-3 rounded-lg text-white focus:outline-0 border-1 border-amber-200"
          />
        </div>

        {error && <p className="text-yellow-300 font-semibold">{error}</p>}

        <Link
          href={"https://www.mtagbikeislamabad.pk"}
          type="submit"
          className="bg-yellow-500 text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 mt-5"
        >
          Check Now
        </Link>
      </form>
    </section>
  );
}

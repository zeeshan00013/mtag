import { MTAG_CENTERS } from "@/lib/mtagCenters";

export default function CentersTable() {
  const anyUnverified = MTAG_CENTERS.some((c) => !c.verified);
  return (
    <>
      {anyUnverified && (
        <div className="note">
          <strong>Confirm before you go.</strong> These locations were reported during the 2026 registration drive.
          Some were temporary booths and may now be closed. We haven&apos;t been able to verify each one against an
          official list yet.
        </div>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Centre</th>
              <th scope="col">Area</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {MTAG_CENTERS.map((c) => (
              <tr key={c.name}>
                <td>
                  <strong>{c.name}</strong>
                  {c.note && <span className="block text-sm text-slate-500">{c.note}</span>}
                </td>
                <td>{c.area}</td>
                <td>{c.verified ? "Confirmed" : "Unconfirmed: check first"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

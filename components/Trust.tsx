import { IconCheck } from "./icons";

const CHECKS = [
  "PASA registration in progress",
  "ZAR and USD recorded on every transaction",
];

export default function Trust() {
  return (
    <section className="scale" id="trust">
      <div className="scale-grid">
        <div>
          <h2 className="scale-h2">
            Built on <span className="red">South African</span> rails. Built for regulation.
          </h2>
          <p className="scale-sub">
            Artery is infrastructure, not a workaround. KYC/KYB, sanctions screening and AML monitoring run
            on every transaction, and PASA registration is in progress — built for exchanges, marketplaces, and platforms that need South Africa
            done right.
          </p>
          <div className="checklist">
            {CHECKS.map((label) => (
              <div className="check" key={label}>
                <div className="check-icon"><IconCheck /></div>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

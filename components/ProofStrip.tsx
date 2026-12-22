const ITEMS = [
  { n: "90,000+", l: "Retail collection points across South Africa", tone: "red" },
  { n: "T+3", l: "Settlement time. Transactions hit your ledger instantly", tone: null },
  { n: "PASA", l: "Registration in progress", tone: "red" },
  { n: "Sandbox", l: "Open now. Create an account and start building", tone: "teal" },
] as const;

export default function ProofStrip() {
  return (
    <div className="proof">
      {ITEMS.map((item) => (
        <div className="proof-item" key={item.l}>
          <div className="proof-n">
            {item.tone ? <span className={item.tone}>{item.n}</span> : item.n}
          </div>
          <div className="proof-l">{item.l}</div>
        </div>
      ))}
    </div>
  );
}

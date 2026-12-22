import SettlementFlow from "./SettlementFlow";
import { LINKS } from "./links";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-h1">
          The infrastructure moving money <span className="red">in South Africa</span>
        </h1>
        <p className="hero-sub">
          Three rails. One integration. Global platforms reach South Africa&apos;s banked and unbanked customers
          alike — cash, card, and bank app, settled to the currency you run on.
        </p>
        <div className="hero-ctas">
          <a href={LINKS.createSandbox} className="btn-primary">
            Create a sandbox account
          </a>
          <a href={LINKS.talkToUs} className="btn-secondary">
            Talk to us
          </a>
        </div>
        <p className="hero-note">
          Free to try, no approval needed to start building. Questions first? Tell us what you need and we&apos;ll
          get back to you soon.
        </p>
        <SettlementFlow />
      </div>
    </section>
  );
}

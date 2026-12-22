import { ArteryLogo } from "./Logo";
import { LINKS } from "./links";
import { LEGAL_PAGES } from "./legalPages";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand">
          <ArteryLogo />
          <p className="foot-desc">
            The infrastructure moving money across emerging markets. Global liquidity. Local rails. One unified
            system.
          </p>
        </div>
        <div className="foot-cols">
        <div className="foot-links">
          <a href={LINKS.apiDocs}>API docs</a>
          <a href={LINKS.knowledgeBase}>Knowledge base</a>
          <a href={LINKS.signIn}>Sign in</a>
          <a href={LINKS.createSandbox}>Create account</a>
          <a href={LINKS.talkToUs}>Talk to us</a>
          <a href={`mailto:${LINKS.supportEmail}`}>{LINKS.supportEmail}</a>
        </div>
        <div className="foot-links">
          <span className="foot-head">Legal</span>
          {LEGAL_PAGES.map((p) => (
            <a key={p.slug} href={`/legal/${p.slug}`}>
              {p.footer}
            </a>
          ))}
        </div>
        </div>
      </div>
      <div className="foot-bottom">
        <div className="foot-copy">© 2026 Artery South Africa (Pty) Ltd. All rights reserved.</div>
      </div>
    </footer>
  );
}

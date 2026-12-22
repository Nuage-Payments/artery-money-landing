import { ArteryLogo } from "./Logo";
import { LINKS } from "./links";

export default function Nav() {
  return (
    <nav className="nav">
      <a href="/" aria-label="Artery home" className="nav-home">
        <ArteryLogo width={142} height={35} />
      </a>
      <div className="nav-links">
        <a href="/#powers">Product</a>
        <a href="/#industries">Industries</a>
        <a href="/#trust">Compliance</a>
        <a href={LINKS.apiDocs}>API docs</a>
        <a href={LINKS.knowledgeBase}>Knowledge base</a>
      </div>
      <div className="nav-ctas">
        <a href={LINKS.talkToUs} className="nav-signin">
          Talk to us
        </a>
        <a href={LINKS.signIn} className="nav-signin">
          Sign in
        </a>
        <a href={LINKS.createSandbox} className="nav-cta">
          Create account
        </a>
      </div>
    </nav>
  );
}

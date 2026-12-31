"use client";

import Script from "next/script";
import { useEffect } from "react";
import { LINKS } from "./links";

/**
 * The website ID from Umami (Websites, Edit). It isn't a secret.
 * While it's empty, no statistics script is loaded.
 */
const UMAMI_WEBSITE_ID = "a457cc5a-c327-409d-b917-77ecb4305fdd";

type Umami = { track: (event: string, data?: Record<string, string>) => unknown };

/** The name shown in Umami for a click on this link, or null if we don't count it. */
function eventName(href: string): string | null {
  if (href === LINKS.createSandbox) return "Create sandbox account";
  if (href === LINKS.talkToUs) return "Talk to us";
  if (href === LINKS.signIn) return "Sign in";
  if (href.startsWith(LINKS.apiDocs)) return "API docs";
  if (href === LINKS.knowledgeBase) return "Knowledge base";
  if (href.startsWith(`${LINKS.knowledgeBase}/`)) return "Help article";
  if (href.startsWith(`mailto:${LINKS.supportEmail}`)) return "Email support";
  return null;
}

/** Where on the page the link is. */
function place(link: Element): string {
  if (link.closest(".help")) return "help";
  if (link.closest("nav")) return "menu";
  if (link.closest("footer")) return "footer";
  if (link.closest(".hero")) return "hero";
  return "page";
}

/**
 * Visitor statistics without cookies. We count clicks here instead of using Umami's
 * data-umami-event attributes, because those hold the visitor back until Umami answers.
 */
export default function Analytics() {
  useEffect(() => {
    if (!UMAMI_WEBSITE_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      const name = link && eventName(link.href);
      if (link && name) (window as { umami?: Umami }).umami?.track(name, { place: place(link) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!UMAMI_WEBSITE_ID) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={UMAMI_WEBSITE_ID}
      data-domains="artery.money,www.artery.money"
      data-exclude-hash="true"
    />
  );
}

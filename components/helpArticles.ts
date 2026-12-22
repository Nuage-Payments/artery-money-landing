import { LINKS } from "./links";

/**
 * Knowledge-base index for the help widget. Each entry points at its page on
 * docs.artery.money (Mintlify). Keep titles and summaries in step with the
 * docs site; the widget searches title, summary, section and keywords.
 */
export type HelpArticle = {
  title: string;
  summary: string;
  section: string;
  slug: string;
  video?: boolean;
  keywords?: string;
};

const kb = (slug: string) => `${LINKS.knowledgeBase}/${slug}`;

export const ARTICLES: HelpArticle[] = [
  { section: "Getting started", title: "Create your sandbox account", slug: "create-sandbox-account", video: true,
    summary: "Sign up and start building with test API keys. No approval needed.", keywords: "sign up register signup test" },
  { section: "Getting started", title: "Go live", slug: "go-live", video: true,
    summary: "Move from sandbox to live: KYB, the documents we ask for, and approval.", keywords: "kyb verification documents approval live production" },
  { section: "Getting started", title: "Sign-in and lockouts", slug: "sign-in-and-lockouts", video: true,
    summary: "Two-factor sign-in, what happens after rejected codes, and how a lock is lifted.", keywords: "login 2fa password locked code" },
  { section: "Getting started", title: "Manage API keys", slug: "manage-api-keys", video: true,
    summary: "Create, rotate and revoke sandbox and live API keys.", keywords: "api key secret rotate revoke" },
  { section: "Collections", title: "How collections work", slug: "how-collections-work", video: true,
    summary: "Easypay PINs, and how customers pay by banking app, or card or cash at the till.", keywords: "pin easypay cash card till retail pay" },
  { section: "Collections", title: "Finding a transaction", slug: "finding-a-transaction", video: true,
    summary: "Search transactions and read the fee chain from rand paid to dollars credited.", keywords: "search transaction fee chain export csv" },
  { section: "Balance and settlement", title: "Reading your balances", slug: "reading-your-balances", video: true,
    summary: "Available, Pending and Reserved, and how money moves between them.", keywords: "balance available pending reserved" },
  { section: "Balance and settlement", title: "Settlement timing", slug: "settlement-timing",
    summary: "When collections become available, business days, holidays, and items on hold.", keywords: "settlement t+3 schedule batch hold holiday" },
  { section: "Funding and withdrawals", title: "Funding with stablecoin", slug: "funding-with-stablecoin", video: true,
    summary: "Fund your balance with USDT on Tron.", keywords: "usdt tron deposit address fund" },
  { section: "Funding and withdrawals", title: "Withdrawal wallets", slug: "withdrawal-wallets",
    summary: "Propose a USDT wallet, how Artery approves it, and withdrawing to it.", keywords: "withdraw wallet destination approve usdt" },
  { section: "Fees and rates", title: "Fees and rates", slug: "fees-and-rates",
    summary: "How pricing works per country, and how a rate is quoted and locked.", keywords: "fee price pricing rate fx spread" },
  { section: "Account", title: "Settings and logs", slug: "settings-and-logs", video: true,
    summary: "Your limits, account settings and the activity log.", keywords: "settings limits logs activity" },
  { section: "Account", title: "Statements", slug: "statements",
    summary: "Your daily statement and how to reconcile against it.", keywords: "statement reconcile report" },
  { section: "Compliance", title: "Supported countries and industries", slug: "compliance",
    summary: "Where we can serve you, industries we exclude, and the checks we run.", keywords: "country countries industry kyc aml sanctions" },
  { section: "Coming soon", title: "Payouts", slug: "payouts",
    summary: "Rand payouts to your customers are coming. Email us to join early access.", keywords: "payout disburse send" },
];

/** Shown before the visitor types anything. */
export const SUGGESTED = [
  "create-sandbox-account",
  "how-collections-work",
  "settlement-timing",
  "go-live",
];

export const articleUrl = (a: HelpArticle) => kb(a.slug);

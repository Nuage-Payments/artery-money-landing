export const LEGAL_UPDATED = "21 December 2026";

// Pages changed since then carry their own date.
export const LEGAL_UPDATED_BY_PAGE: Record<string, string> = {
  "money-safety": "24 December 2026",
  privacy: "31 December 2026",
};

export const LEGAL_PAGES = [
  { slug: "terms", title: "Terms and Conditions", footer: "Terms and Conditions" },
  { slug: "money-safety", title: "How We Keep Your Money Safe", footer: "How we keep your money safe" },
  { slug: "compliance", title: "Compliance", footer: "Compliance" },
  { slug: "privacy", title: "Privacy Policy", footer: "Privacy Policy" },
  { slug: "e-communications", title: "Electronic Communications Consent", footer: "Electronic communications consent" },
] as const;

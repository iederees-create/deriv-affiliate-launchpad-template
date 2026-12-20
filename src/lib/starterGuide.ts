import { affiliateConfig } from "../config/affiliateConfig";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isStarterGuideEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function starterGuideMailto(email: string): string {
  const trimmed = email.trim();
  const subject = "Free starter guide request";
  const body = [
    "Please send the free Prompt-Trading Starter Guide.",
    "",
    `Email: ${trimmed}`,
    "",
    "I am asking only for the free starter guide. This is not a request for financial advice."
  ].join("\n");
  return `mailto:${affiliateConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

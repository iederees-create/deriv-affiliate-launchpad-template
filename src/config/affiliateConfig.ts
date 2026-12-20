export const affiliateConfig = {
  brandName: "Apex Trade Network",
  productName: "Apex Trade Network",
  affiliateOwnerName: "Iederees Francis",
  primaryAffiliateLink: "https://t.deriv.link?t=VQGBGPUYGJDZ",
  demoAccountLink: "https://t.deriv.link?t=VQGBGPUYGJDZ&utm_source=social&utm_medium=site&utm_campaign=call-pulse&utm_content=cta",
  liveAccountLink: "https://t.deriv.link?t=VQGBGPUYGJDZ&utm_source=social&utm_medium=site&utm_campaign=call-pulse&utm_content=live",
  // Master Partner (sub-partner recruiting) link. Partner CTAs only. Never use for client/demo CTAs.
  partnerProgrammeLink: "https://t.deriv.link?t=CJPM6RJH7U55",
  masterPartnerLink: "https://t.deriv.link?t=CJPM6RJH7U55",
  masterPartnerCode: "PY57FVFTTZGU",
  telegramGroupPath: "/deriv-affiliate-launchpad-template/members",
  referralCode: "28EX72Q47LR4",
  derivAppId: 1089, // Replace with your app_id from https://api.deriv.com (API management). 1089 is Deriv’s public test id.
  managedStrategy: {
    enabled: false,
    providerHandle: "",
    officialSetupGuide: "https://traders-academy.deriv.com/trading-guides/deriv-nakala-copy-trading-app-setup-guide",
    androidApp: "https://play.google.com/store/apps/details?id=com.deriv.pelican",
    iosApp: "https://apps.apple.com/za/app/deriv-nakala/id6742988869",
    consentVersion: "apex-managed-strategy-v1.0-2026-08-24"
  },
  learnBasicsLink: "/deriv-affiliate-launchpad-template/learn",
  whatsappNumber: "+27762851980",
  email: "iedereesfrancis@gmail.com",
  whatsappChatUrl: "https://wa.me/27762851980",
  mandatoryDisclosure:
    "Independent partner desk, not official Deriv. Trading involves risk of loss. Not financial advice. Demo practice recommended. We may earn a commission if you sign up through our links.",
  disclosureText:
    "Affiliate disclosure: this site is independently run by Iederees Francis. I may earn a commission if you register, deposit, trade, or join a partner programme through the links on this site.",
  riskDisclaimer:
    "Trading involves risk. CFDs and other leveraged products can result in losses greater than the initial amount committed. This website is educational and promotional, not financial advice.",
  socialLinks: {
    tiktok: "https://www.tiktok.com/@tradegrurufx",
    linkedin: "https://www.linkedin.com/in/iederees-francis-973879228/",
    youtube: "",
    instagram: "",
    x: ""
  },
  sitWithMe: {
    priceLabel: "R1,800",
    durationMinutes: 60,
    whatsappMessage:
      "Hi Iederees, I want the 60-minute sit-with-you walkthrough of the 14-day demo plan for R1,800. I will open a tagged Deriv demo. You do not place live trades for me."
  },
  themeColours: {
    background: "#08111f",
    surface: "#101a2b",
    primary: "#6be4c4",
    secondary: "#8ab4ff",
    accent: "#f8d06b"
  }
} as const;

export type AffiliateConfig = typeof affiliateConfig;

const socialLinkLabels: Record<keyof typeof affiliateConfig.socialLinks, string> = {
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  instagram: "Instagram",
  x: "X"
};

export function filledSocialLinks() {
  return (Object.keys(affiliateConfig.socialLinks) as Array<keyof typeof affiliateConfig.socialLinks>)
    .filter((key) => affiliateConfig.socialLinks[key])
    .map((key) => ({
      key,
      label: socialLinkLabels[key],
      href: affiliateConfig.socialLinks[key]
    }));
}

export function whatsappUrl(message: string) {
  const number = affiliateConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

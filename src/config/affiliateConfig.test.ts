import { describe, expect, it } from "vitest";
import { affiliateConfig, filledSocialLinks, whatsappUrl } from "./affiliateConfig";

describe("affiliate public surfaces", () => {
  it("exposes TikTok and trader LinkedIn, and hides empty channels", () => {
    const links = filledSocialLinks();
    expect(links.map((item) => item.key)).toEqual(["tiktok", "linkedin"]);
    expect(links[0]?.href).toBe("https://www.tiktok.com/@tradegrurufx");
    expect(links[1]?.href).toContain("iederees-francis-973879228");
  });

  it("prices the sit-with-you walkthrough in rand and keeps it on demo", () => {
    const { sitWithMe } = affiliateConfig;
    expect(sitWithMe.priceLabel).toBe("R1,800");
    expect(sitWithMe.durationMinutes).toBe(60);
    expect(sitWithMe.whatsappMessage).toMatch(/14-day demo plan/i);
    expect(sitWithMe.whatsappMessage).toMatch(/do not place live trades/i);
    expect(sitWithMe.whatsappMessage.toLowerCase()).not.toMatch(/fund live|deposit now/);
  });

  it("builds a WhatsApp deep link with the sit-with-you message", () => {
    const href = whatsappUrl(affiliateConfig.sitWithMe.whatsappMessage);
    expect(href).toContain("wa.me/27762851980");
    expect(href).toContain(encodeURIComponent(affiliateConfig.sitWithMe.whatsappMessage));
  });

  it("keeps client signup and partner recruitment links distinct", () => {
    expect(affiliateConfig.primaryAffiliateLink).toBe("https://t.deriv.link?t=VQGBGPUYGJDZ");
    expect(affiliateConfig.referralCode).toBe("28EX72Q47LR4");
    expect(affiliateConfig.masterPartnerLink).toBe("https://t.deriv.link?t=CJPM6RJH7U55");
    expect(affiliateConfig.masterPartnerCode).toBe("PY57FVFTTZGU");
    expect(affiliateConfig.whatsappChatUrl).toBe("https://wa.me/27762851980");
    expect(affiliateConfig.socialLinks.tiktok).toBe("https://www.tiktok.com/@tradegrurufx");
    expect(affiliateConfig.mandatoryDisclosure).toBe(
      "Independent partner desk, not official Deriv. Trading involves risk of loss. Not financial advice. Demo practice recommended. We may earn a commission if you sign up through our links."
    );
  });
});

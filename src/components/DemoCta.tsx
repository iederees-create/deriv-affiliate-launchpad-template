import { CTA } from "./CTA";
import { affiliateConfig } from "../config/affiliateConfig";

export function DemoCta({ label = "Open a free Deriv demo account" }: { label?: string }) {
  return (
    <div className="cta-row">
      <CTA href={affiliateConfig.primaryAffiliateLink}>{label}</CTA>
      <p className="fine-print">
        Client signup link {affiliateConfig.primaryAffiliateLink} · Referral code {affiliateConfig.referralCode}
      </p>
    </div>
  );
}

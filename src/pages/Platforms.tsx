import { Bot, CandlestickChart, ChartArea, LineChart, MonitorSmartphone, Smartphone } from "lucide-react";
import { CTA } from "../components/CTA";
import { Card, DisclosureBand, SectionHeader } from "../components/Section";
import { Seo } from "../components/Seo";
import { affiliateConfig } from "../config/affiliateConfig";

const platforms = [
  ["Deriv MT5", "Multi-asset trading terminal commonly used by advanced traders where available.", CandlestickChart],
  ["Deriv Bot", "Automation-oriented platform for users exploring rule-based trading concepts.", Bot],
  ["Deriv Trader", "Browser-based trading experience for eligible users and regions.", MonitorSmartphone],
  ["Deriv GO", "Mobile-first trading access where supported by the broker and region.", Smartphone],
  ["cTrader", "A third-party trading platform supported by selected brokers and programmes.", ChartArea],
  ["TradingView", "Charting and analysis platform availability depends on integration, account type, and region.", LineChart]
] as const;

export function Platforms() {
  return (
    <>
      <Seo
        title={`Deriv platforms overview | ${affiliateConfig.brandName}`}
        description="A plain overview of Deriv MT5, Deriv Bot, Deriv Trader, Deriv GO, cTrader and TradingView. Availability depends on account type and region."
        path="/platforms"
      />
      <section className="page-hero">
        <p className="eyebrow">Platform education</p>
        <h1>Understand the platform before you open an account.</h1>
        <p>Availability depends on account type, country, regulation, and current product support. This is education, not a recommendation.</p>
      </section>
      <section className="section">
        <SectionHeader title="Platforms you may see on Deriv" text="Names and availability can change. Confirm on Deriv before you rely on a platform." />
        <div className="card-grid">
          {platforms.map(([title, text, Icon]) => <Card key={title} title={title} icon={Icon}>{text}</Card>)}
        </div>
      </section>
      <section className="section cta-panel">
        <div>
          <h2>Start on a free demo</h2>
          <p>Open a practice account first. Referral code {affiliateConfig.referralCode}.</p>
        </div>
        <CTA href={affiliateConfig.primaryAffiliateLink}>Open a free Deriv demo account</CTA>
      </section>
      <DisclosureBand />
    </>
  );
}

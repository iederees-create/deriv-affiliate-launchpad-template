import { Link } from "react-router-dom";
import { CTA } from "../components/CTA";
import { DisclosureBand, SectionHeader } from "../components/Section";
import { Seo } from "../components/Seo";
import { affiliateConfig } from "../config/affiliateConfig";

export function About() {
  return (
    <>
      <Seo
        title={`About and disclosures | ${affiliateConfig.brandName}`}
        description="Apex Trade Network is an independent Deriv partner desk run by Iederees Francis in South Africa. Not official Deriv. Trading involves risk of loss."
        path="/about"
      />
      <section className="page-hero">
        <p className="eyebrow">About this desk</p>
        <h1>Independent partner desk, not official Deriv.</h1>
        <p>
          Apex Trade Network is run by {affiliateConfig.affiliateOwnerName}, an independent Deriv affiliate and introducing-broker partner in South Africa.
          This website is not Deriv, not a Deriv office, and not an official Deriv publication.
        </p>
      </section>
      <DisclosureBand />
      <section className="section">
        <SectionHeader title="Who runs the site" />
        <p>
          {affiliateConfig.affiliateOwnerName} publishes education, a public demo desk, and partner information.
          He does not hold client funds, does not manage client accounts, and does not place trades for visitors.
        </p>
        <p>
          Contact: <a href={affiliateConfig.whatsappChatUrl}>Chat on WhatsApp</a>
          {" · "}
          <a href={`mailto:${affiliateConfig.email}`}>{affiliateConfig.email}</a>
          {" · "}
          <a href={affiliateConfig.socialLinks.tiktok}>TikTok @tradegrurufx</a>
        </p>
      </section>
      <section className="section">
        <SectionHeader title="How this desk may be paid" />
        <p>
          If you open a Deriv account through the client link on this site, Deriv may pay a commission.
          If you join as a partner through the Master Partner link, Deriv may pay partner commissions under its own programme.
          Rates are set by Deriv and shown in the official Partner Hub. This site does not invent or guarantee any rate, income, or trading result.
        </p>
        <p>Client signup: {affiliateConfig.primaryAffiliateLink} · Referral code {affiliateConfig.referralCode}</p>
        <p>Partner recruitment: {affiliateConfig.masterPartnerLink} · Partner code {affiliateConfig.masterPartnerCode}</p>
      </section>
      <section className="section">
        <SectionHeader title="Risk and advice" />
        <p>
          Trading involves risk of loss. Options and CFDs can result in losing the amount you stake, and leveraged products can lose more.
          Nothing on this site is financial advice. Demo practice is recommended before any live account.
        </p>
        <div className="cta-row">
          <CTA href="/deriv-affiliate-launchpad-template/risk-disclosure">Read the risk disclosure</CTA>
          <CTA href={affiliateConfig.primaryAffiliateLink} variant="secondary">Open a free Deriv demo account</CTA>
        </div>
        <p><Link className="text-link" to="/partners">Become a partner</Link></p>
      </section>
    </>
  );
}

import { useState } from "react";
import { BookOpen, LayoutTemplate, Megaphone, Users } from "lucide-react";
import { CTA } from "../components/CTA";
import { Card, DisclosureBand, SectionHeader } from "../components/Section";
import { Seo } from "../components/Seo";
import { affiliateConfig } from "../config/affiliateConfig";

const disclosure = affiliateConfig.mandatoryDisclosure;

const captions = [
  {
    platform: "LinkedIn",
    text: `Running a trading community or education page? I work with the Apex Trade Network partner desk. You get your own Deriv Partner Hub, and the desk shares demo sessions and ready-made education posts. Demo funds only. No income promises.\n\n${disclosure}`
  },
  {
    platform: "TikTok",
    text: `Teach trading? You can join as a partner and use demo-first education content. Link in bio for the live desk. No profit claims.\n\n${disclosure}`
  },
  {
    platform: "Instagram",
    text: `Watch a live Deriv demo desk. Every trade is posted, losses included. If you want to share education with your audience as a partner, ask for the kit. No income promises.\n\n${disclosure}`
  }
];

const faqs = [
  {
    q: "Is there a fee to join?",
    a: "There is no fixed fee charged by Apex Trade Network to join as a sub-partner. Deriv runs the partner programme and the Partner Hub."
  },
  {
    q: "Who pays partner commissions?",
    a: "Deriv pays eligible partner commissions into the partner’s own Partner Hub, under Deriv’s current programme terms. Apex does not hold partner funds."
  },
  {
    q: "What commission rate will I get?",
    a: "Rates are set by Deriv and shown in the official Partner Hub. This page does not list, invent, or guarantee any rate or income."
  },
  {
    q: "What is the difference between Affiliate and IB?",
    a: "In Deriv’s partner programme, the Affiliate route is generally tied to options activity and can use a revenue-share style plan. The IB route is generally tied to CFD volume on platforms such as MT5 and Deriv X. Exact eligibility and rates are shown by Deriv in the Partner Hub."
  },
  {
    q: "Do sub-partners keep their own commissions?",
    a: "Yes. A sub-partner keeps their own eligible commissions, paid by Deriv into their own Partner Hub. This desk does not collect those commissions on the sub-partner’s behalf."
  },
  {
    q: "Does Apex manage client accounts?",
    a: "No. Partners and clients keep control of their own Deriv accounts. This desk does not hold funds or place trades for anyone."
  }
] as const;

function CopyCaption({ platform, text }: { platform: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <article className="card">
      <h3>{platform}</h3>
      <p style={{ whiteSpace: "pre-wrap" }}>{text}</p>
      <button
        type="button"
        className="cta cta-secondary"
        onClick={() => {
          navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => setCopied(false));
        }}
      >
        <span>{copied ? "Copied" : "Copy caption"}</span>
      </button>
    </article>
  );
}

export function Partners() {
  return (
    <>
      <Seo
        title={`Become a Partner | ${affiliateConfig.brandName}`}
        description="Join the Apex Trade Network as a Deriv sub-partner. Affiliate and IB routes explained. Your own Partner Hub. No joining fee from Apex. No income guarantees."
        path="/partners"
      />
      <section className="page-hero">
        <p className="eyebrow">Become a Partner · Master Partner programme</p>
        <h1>Recruit with your own Partner Hub. Keep your own commissions.</h1>
        <p>
          This page is for educators, creators, and community owners who want to refer people to Deriv as sub-partners under the Master Partner programme.
          Deriv sets and pays commissions. No income is guaranteed. Independent partner desk, not official Deriv.
        </p>
        <div className="cta-row">
          <CTA href={affiliateConfig.masterPartnerLink}>Sign up as a partner</CTA>
          <CTA href={affiliateConfig.whatsappChatUrl} variant="secondary" whatsapp>Chat on WhatsApp</CTA>
        </div>
        <p className="fine-print">Master Partner link {affiliateConfig.masterPartnerLink} · Partner code {affiliateConfig.masterPartnerCode}</p>
      </section>
      <DisclosureBand />

      <section className="section">
        <SectionHeader
          eyebrow="Two partner routes"
          title="Affiliate and IB, explained without invented rates"
          text="Deriv’s public partner materials describe more than one way a partner may be paid. The official Partner Hub is the place to confirm which plans apply to you."
        />
        <div className="card-grid">
          <Card title="Affiliate: options revenue share">
            The Affiliate route is generally linked to referred clients’ eligible options activity. A revenue-share plan, where offered, pays a share of eligible net revenue as defined by Deriv. The current rate is set by Deriv and shown in the Partner Hub.
          </Card>
          <Card title="IB: CFD volume commissions">
            The introducing-broker route is generally linked to referred clients’ CFD trading volume on platforms such as MT5 and Deriv X. Commission is typically based on volume, not on a client’s profit or loss. The current schedule is set by Deriv and shown in the Partner Hub.
          </Card>
          <Card title="Your own Partner Hub">
            Sub-partners keep their own eligible commissions. Deriv pays those commissions into the sub-partner’s own Partner Hub. Apex does not take custody of partner payouts.
          </Card>
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="How it works" title="Three steps" />
        <div className="card-grid">
          <Card title="1. Sign up with the Master Partner link">Use {affiliateConfig.masterPartnerLink} and partner code {affiliateConfig.masterPartnerCode}. Do not use the client demo link for partner recruitment.</Card>
          <Card title="2. Open your Partner Hub">After Deriv approves the partner account, your own links, reports, and current rates appear in the official Partner Hub.</Card>
          <Card title="3. Share demo-first education">Point people to a free demo first. Use the education, ready content, and public demo desk from Apex. Do not promise profits or income.</Card>
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="What Apex provides" title="Support for partners" />
        <div className="card-grid">
          <Card icon={BookOpen} title="Education">Beginner lessons, risk notes, and a demo-first path you can send to your audience.</Card>
          <Card icon={Megaphone} title="Ready content">Captions and page links with disclosures already written. Replace the partner link with your own Hub link before you publish.</Card>
          <Card icon={LayoutTemplate} title="Demo desk">A public Chart Select demo desk your audience can watch without logging in. Practice funds only.</Card>
          <Card icon={Users} title="Direct questions">Ask Iederees on WhatsApp if you need help understanding the desk materials. He does not place trades for you or your audience.</Card>
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="Partner kit" title="Captions you can adapt" text="Swap in your own referral link from your Partner Hub. Keep the disclosure line." />
        <div className="card-grid">
          {captions.map((caption) => <CopyCaption key={caption.platform} {...caption} />)}
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="FAQ" title="Partner questions" />
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <div className="cta-row">
          <CTA href={affiliateConfig.masterPartnerLink}>Sign up as a partner</CTA>
          <CTA href={affiliateConfig.whatsappChatUrl} variant="secondary" whatsapp>Chat on WhatsApp</CTA>
        </div>
      </section>
    </>
  );
}

import { FormEvent, useState } from "react";
import { CTA } from "../components/CTA";
import { LiveV75Chart } from "../components/LiveV75Chart";
import { DisclosureBand, SectionHeader } from "../components/Section";
import { Seo } from "../components/Seo";
import { affiliateConfig } from "../config/affiliateConfig";
import { isStarterGuideEmail, starterGuideMailto } from "../lib/starterGuide";

const benefits = [
  {
    title: "Turn chart ideas into clear, testable rules",
    text: "Replace guesswork with structured conditions—such as combining a 15-minute 20-candle SMA trend filter with a 1-minute RSI(14) reversal check on Volatility 75 (1s) (1HZ75V) 5-minute rise/fall contracts."
  },
  {
    title: "Built-in discipline and risk controls",
    text: "Enforce your own pre-set rules automatically, including small stakes ($0.35–$1, scaling at 3.5% of bankroll), a 3-trade daily cap, automatic pauses after 2 consecutive losses or $1.05 down in a day, and no stake increases after a loss."
  },
  {
    title: "Honest tracking from day one",
    text: "Every automated demo trade—wins and losses alike—is logged to a CSV so you can review real data instead of relying on memory."
  },
  {
    title: "You stay in full control of your account and funds",
    text: "Demo checks run hourly from 8 AM to 10 PM SAST, while any real-money trade is sent to you for explicit human approval before it is placed. You keep sole control of your Deriv account—we never hold funds or place trades for you."
  }
] as const;

const steps = [
  {
    title: "Connect Live Public Market Data & Define Your Rules",
    text: "Set up a free Deriv demo account, connect live public Deriv prices and OHLC candles (for volatility indices like 1HZ75V), and define your entry, duration, and risk rules in plain, testable logic."
  },
  {
    title: "Run Scheduled Demo Tests & Log Every Outcome",
    text: "Schedule hourly checks between 8 AM and 10 PM SAST so your AI assistant evaluates your rules, places demo trades automatically when conditions match, and records every trade (wins and losses) into a CSV log."
  },
  {
    title: "Review the Data & Gate Any Live Trade Behind Your Approval",
    text: "Audit your demo log honestly to see how your rules behave over time. If you ever connect a real-money account, the assistant sends each trade setup to you for explicit confirmation—nothing executes live without your sign-off."
  }
] as const;

const included = [
  "Live public Deriv data connection: Configured to pull public Deriv prices and OHLC candles for volatility indices such as Volatility 75 (1s) (1HZ75V).",
  "Your strategy as fixed rules: Configured using the reference rule set (15-minute 20-SMA trend + 1-minute RSI(14) 3-candle reversal on 5-minute rise/fall contracts) or adapted to your own testable rules.",
  "Hourly scheduled demo checks: Automated checks running hourly from 8 AM to 10 PM SAST on your demo account.",
  "Risk-control guardrails: Configured for $0.35–$1 stakes, 3.5% bankroll sizing, a max of 3 trades per day, automatic stops after 2 losses in a row or $1.05 down in a day, and no stake increases after a loss.",
  "Automated CSV trade log: Logs every demo and live trade—wins and losses alike—for honest review.",
  "Human-approval step for live trades: Any real-money trade setup is sent to you for explicit confirmation before execution.",
  "Full blueprint guide + walkthrough/handover session: You receive the complete 9-chapter blueprint guide and a walkthrough/handover session, plus continuous ongoing support via WhatsApp."
] as const;

const faqs = [
  {
    q: "Will this make me money?",
    a: "No—there is no guarantee of profit, and you should not expect one. This is an educational guide and a technical setup service for building an AI assistant that tests trading ideas systematically. Synthetic volatility indices are randomly generated, which means no strategy has a proven edge. That is precisely why this workflow starts on a demo account, logs every win and loss honestly, and helps you evaluate an idea with real data before risking capital."
  },
  {
    q: "Do you have a verified live track record for this strategy?",
    a: "No. Demo testing of this workflow has just begun, and there is no live track record. We are offering the technical build, configuration, and education—data connector, rule checks, risk controls, CSV logging, and human approval—not selling trading results or signals."
  },
  {
    q: "What does the done-for-you setup include?",
    a: "For R10,000, Iederees personally builds and configures your AI trading assistant: connecting live public Deriv market data, encoding your strategy as fixed rules, setting up hourly scheduled demo checks (8 AM–10 PM SAST), configuring the risk controls ($0.35–$1 stake, 3.5% bankroll sizing, max 3 trades/day, stops after 2 consecutive losses or $1.05 down in a day, and no stake increase after a loss), setting up CSV logging for all wins and losses, and adding the explicit human-approval step for any real-money trade. It also includes the full blueprint guide and a walkthrough/handover session, plus continuous ongoing support via WhatsApp. You keep full control of your own account—Iederees never holds funds or places trades for you. To book, use Chat on WhatsApp (https://wa.me/27762851980)."
  },
  {
    q: "Does the AI trade my real money automatically?",
    a: "No. Only demo trades are placed automatically during the scheduled 8 AM–10 PM SAST hourly checks. Every real-money trade requires your explicit approval before anything is executed, and you remain in sole control of your Deriv account at all times."
  },
  {
    q: "What is the difference between the free starter guide and the R10,000 done-for-you setup?",
    a: "The free starter guide (delivered by email) is a self-guided introduction covering Deriv demo account setup, turning a strategy into testable rules, and two starter prompts you can run manually. The R10,000 Done-For-You Setup is a personal build where Iederees configures the complete automated workflow for you—public Deriv data connector, fixed strategy rules, hourly demo checks, risk guardrails, CSV logging, and human-approval gating—and hands it over with the full blueprint guide and a walkthrough/handover session."
  }
] as const;

export function AiAssistant() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isStarterGuideEmail(email)) {
      setError("Enter a valid email address.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
    window.location.href = starterGuideMailto(email);
  };

  return (
    <>
      <Seo
        title={`AI Trading Assistant for Deriv | ${affiliateConfig.brandName}`}
        description="Build your own AI trading assistant for Deriv. Test ideas on demo before you risk a cent. Free starter guide or R10,000 done-for-you setup."
        path="/ai-assistant"
      />
      <section className="page-hero">
        <p className="eyebrow">Apex Trade Network · Independent partner desk</p>
        <h1>Build Your Own AI Trading Assistant for Deriv — Test Ideas on Demo Before You Risk a Cent</h1>
        <p>
          Start with our free starter guide to learn prompt-based rule testing on a Deriv demo account, or book our R10,000 Done-For-You Setup where we build and configure the assistant for you—pulling live public Deriv chart data, checking fixed rules on a schedule, logging every win and loss to CSV, and requiring your explicit approval before any real-money trade.
        </p>
      </section>
      <DisclosureBand />

      <section className="section">
        <SectionHeader eyebrow="Public market data" title="Watch live public Deriv prices while you read" />
        <LiveV75Chart />
      </section>

      <section className="section">
        <SectionHeader eyebrow="Key benefits" title="What this workflow is for" />
        <div className="card-grid offer-benefit-grid">
          {benefits.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="How it works" title="How It Works (3 Steps)" />
        <div className="card-grid">
          {steps.map((item, index) => (
            <article className="card" key={item.title}>
              <h3>{index + 1}. {item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="Done-for-you setup"
          title="Want It Built and Configured for You? Book the Done-For-You Setup (R10,000)"
          text="If you would rather skip the technical assembly and start testing on demo with a working system, Iederees Francis will personally build and configure your AI trading assistant for you—complete with the full blueprint guide and a walkthrough/handover session so you can run and adjust it yourself."
        />
        <ul className="strategy-list">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          You keep full control of your own Deriv account at all times. Iederees builds and hands over the workflow—he never holds your funds, never manages your account, and never places trades on your behalf.
        </p>
        <p>Ready to book the R10,000 Done-For-You Setup or ask how it fits your workflow? Message Iederees directly to get started.</p>
        <div className="cta-row">
          <CTA href="https://wa.me/27762851980" whatsapp>Chat on WhatsApp</CTA>
        </div>
      </section>

      <section className="section split">
        <div className="panel">
          <SectionHeader
            title="Start Free: Get the Prompt-Trading Starter Guide"
            text="Enter your email to receive our free starter guide covering how to set up a Deriv demo account, write a strategy as testable rules, and run your first copy-paste AI prompts on 1HZ75V."
          />
          <form className="starter-guide-form" onSubmit={submit}>
            <label>
              <span>Your Email Address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your Email Address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <button className="cta cta-primary" type="submit">Send Me the Free Starter Guide</button>
          </form>
          {error ? <p className="fine-print" role="alert">{error}</p> : null}
          {sent ? <p className="fine-print" role="status">Your email app should open with a request for the free starter guide. Only your email is included.</p> : null}
          <p className="fine-print">This static site has no mailing-list backend. The button opens a pre-filled email to {affiliateConfig.email} asking for the free starter guide. We collect nothing beyond that email.</p>
        </div>
        <div className="panel">
          <SectionHeader
            title="Need a Practice Account First?"
            text="Open a free Deriv demo account to follow along with the starter guide or prepare for your done-for-you setup using virtual funds before deciding whether to trade live."
          />
          <div className="cta-row">
            <CTA href={affiliateConfig.primaryAffiliateLink}>Open a Free Deriv Demo Account</CTA>
          </div>
          <p className="fine-print">Referral Code: {affiliateConfig.referralCode}</p>
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="disclosure-band" aria-label="Mandatory disclosure">
        Independent partner desk, not official Deriv. Trading involves risk of loss. Not financial advice. Demo practice recommended. We may earn a commission if you sign up through our links.
      </section>
    </>
  );
}

import { Link } from "react-router-dom";

export function OfferBanner() {
  return (
    <div className="offer-banner">
      <p>
        New: AI trading assistant for Deriv. Test ideas on demo before you risk a cent.
      </p>
      <Link to="/ai-assistant">See the free starter guide and R10,000 setup</Link>
    </div>
  );
}

export function OfferCard() {
  return (
    <aside className="offer-card" aria-label="AI trading assistant offer">
      <p className="eyebrow">New offer</p>
      <h2>Build Your Own AI Trading Assistant for Deriv — Test Ideas on Demo Before You Risk a Cent</h2>
      <p>
        Start with the free starter guide, or book the R10,000 Done-For-You Setup with continuous ongoing support via WhatsApp.
        Demo practice first. No profit claims.
      </p>
      <Link className="cta cta-primary" to="/ai-assistant">
        Open the AI assistant offer
      </Link>
    </aside>
  );
}

export function OfferFooterCta() {
  return (
    <section className="offer-footer-cta" aria-label="AI assistant offer">
      <div>
        <p className="eyebrow">AI trading assistant</p>
        <h2>Start with the free starter guide, or book the done-for-you setup.</h2>
        <p>Independent partner desk. Demo practice recommended. Trading involves risk of loss.</p>
      </div>
      <Link className="cta cta-secondary" to="/ai-assistant">
        View the offer
      </Link>
    </section>
  );
}

import { useEffect, useState } from "react";
import {
  EDUCATION_LABEL,
  formatQuote,
  subscribePublicMarkets,
  TICKER_MARKETS,
  type PublicQuote,
  type SocketStatus
} from "../lib/publicMarket";

export function LiveMarketStrip() {
  const [status, setStatus] = useState<SocketStatus>("connecting");
  const [quotes, setQuotes] = useState<Record<string, PublicQuote>>({});

  useEffect(() => {
    const stop = subscribePublicMarkets(
      TICKER_MARKETS.map((item) => item.symbol),
      {
        onQuote: (quote) => {
          setQuotes((current) => {
            const previous = current[quote.symbol];
            if (quote.closed && previous && Number.isFinite(previous.quote)) {
              return { ...current, [quote.symbol]: { ...previous, closed: true } };
            }
            if (!Number.isFinite(quote.quote)) {
              return previous ? current : { ...current, [quote.symbol]: quote };
            }
            return { ...current, [quote.symbol]: quote };
          });
        },
        onStatus: setStatus
      }
    );
    return stop;
  }, []);

  return (
    <section className="market-strip" aria-label="Live public Deriv market data">
      <div className="market-strip-inner">
        <p className="market-strip-status">
          {status === "live" ? "Public feed" : status === "connecting" ? "Connecting" : "Feed unavailable"}
        </p>
        <ul className="market-strip-list">
          {TICKER_MARKETS.map((market) => {
            const quote = quotes[market.symbol];
            const value = quote && Number.isFinite(quote.quote) ? formatQuote(quote.quote, quote.pipSize) : "—";
            return (
              <li key={market.symbol}>
                <span>{market.label}</span>
                <strong>{value}</strong>
                {quote?.closed ? <em>Closed</em> : null}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="market-strip-note">{EDUCATION_LABEL}</p>
    </section>
  );
}

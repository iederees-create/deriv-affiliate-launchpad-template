import { useEffect, useState } from "react";
import { DemoCta } from "../components/DemoCta";
import { LiveV75Chart } from "../components/LiveV75Chart";
import { DisclosureBand, SectionHeader } from "../components/Section";
import { Seo } from "../components/Seo";
import { affiliateConfig } from "../config/affiliateConfig";
import {
  EDUCATION_LABEL,
  formatQuote,
  subscribePublicMarkets,
  TICKER_MARKETS,
  type PublicQuote,
  type SocketStatus
} from "../lib/publicMarket";

const notes: Record<string, string> = {
  "1HZ75V": "Synthetic volatility index with 1-second ticks. Randomly generated. Useful for demo practice, not a forecast.",
  "1HZ100V": "Synthetic volatility index with 1-second ticks and a higher stated volatility than Volatility 75 (1s).",
  R_75: "Synthetic Volatility 75 index. The quote is a public print, not a trade instruction.",
  frxXAUUSD: "Gold versus US dollar. This market can close. A closed print is the last public candle, not a live tick.",
  frxEURUSD: "Euro versus US dollar. Forex hours apply. Weekend or holiday closures are normal.",
  cryBTCUSD: "Bitcoin versus US dollar as a public quote. Crypto CFDs can move sharply and involve risk of loss."
};

export function Markets() {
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
            if (!Number.isFinite(quote.quote)) return previous ? current : { ...current, [quote.symbol]: quote };
            return { ...current, [quote.symbol]: quote };
          });
        },
        onStatus: setStatus
      }
    );
    return stop;
  }, []);

  return (
    <>
      <Seo
        title={`Live public Deriv markets | ${affiliateConfig.brandName}`}
        description="Educational live public prices for selected Deriv volatility indices, gold, EUR/USD and BTC/USD. Not a trading signal."
        path="/markets"
      />
      <section className="page-hero">
        <p className="eyebrow">Educational market board</p>
        <h1>Watch public Deriv prices. Do not treat them as signals.</h1>
        <p>
          This page reads Deriv’s public market-data feed in your browser. No login. No trading calls.
          {` ${EDUCATION_LABEL}`}
        </p>
      </section>
      <DisclosureBand />
      <section className="section">
        <SectionHeader
          eyebrow={status === "live" ? "Public feed connected" : status === "connecting" ? "Connecting to the public feed" : "Public feed unavailable"}
          title="Selected markets"
          text="If a market is closed, the board keeps the last public candle when Deriv provides one. If the feed fails, the page still works and the prices stay blank."
        />
        <div className="market-board">
          {TICKER_MARKETS.map((market) => {
            const quote = quotes[market.symbol];
            const value = quote && Number.isFinite(quote.quote) ? formatQuote(quote.quote, quote.pipSize) : "—";
            return (
              <article className="market-card" key={market.symbol}>
                <p className="eyebrow">{market.symbol}</p>
                <h2>{market.label}</h2>
                <p className="market-card-price">{value}</p>
                <p>{quote?.closed ? "Market closed. Last public candle shown if available." : "Public quote for education."}</p>
                <p>{notes[market.symbol]}</p>
              </article>
            );
          })}
        </div>
        <p className="fine-print">{EDUCATION_LABEL}</p>
      </section>
      <section className="section">
        <SectionHeader title="Volatility 75 (1s) live chart" text="A small public tick chart for education. It is not a buy or sell signal." />
        <LiveV75Chart />
      </section>
      <section className="section">
        <SectionHeader title="Practise on demo first" text="If you want to follow these markets yourself, start with a free demo account and virtual funds." />
        <DemoCta />
      </section>
    </>
  );
}

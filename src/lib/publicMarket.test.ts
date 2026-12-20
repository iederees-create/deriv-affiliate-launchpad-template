import { describe, expect, it } from "vitest";
import {
  closedSymbolFromError,
  formatQuote,
  parseHistoryQuote,
  parsePublicTick,
  parseTickSeries,
  PUBLIC_WS
} from "./publicMarket";

describe("public Deriv market helpers", () => {
  it("uses the documented public websocket without an app id", () => {
    expect(PUBLIC_WS).toBe("wss://api.derivws.com/trading/v1/options/ws/public");
  });

  it("parses a live tick", () => {
    expect(parsePublicTick({ tick: { symbol: "1HZ75V", quote: 2974.63, epoch: 1_700_000_000, pip_size: 2 } })).toEqual({
      symbol: "1HZ75V",
      quote: 2974.63,
      epoch: 1_700_000_000,
      pipSize: 2,
      closed: false
    });
  });

  it("falls back to the last candle when tick history is empty", () => {
    expect(
      parseHistoryQuote({
        echo_req: { ticks_history: "frxXAUUSD" },
        history: { prices: [], times: [] },
        candles: [{ close: 3651.16, epoch: 1_797_627_300 }],
        pip_size: 2
      })
    ).toEqual({
      symbol: "frxXAUUSD",
      quote: 3651.16,
      epoch: 1_797_627_300,
      pipSize: 2,
      closed: true
    });
  });

  it("reads a tick series for the education chart", () => {
    expect(
      parseTickSeries({
        history: { prices: [1.1, 1.2], times: [10, 11] }
      })
    ).toEqual([
      { epoch: 10, quote: 1.1 },
      { epoch: 11, quote: 1.2 }
    ]);
  });

  it("detects a closed-market error without treating it as a crash", () => {
    expect(
      closedSymbolFromError({
        error: { code: "MarketIsClosed" },
        echo_req: { ticks: "frxEURUSD", subscribe: 1 }
      })
    ).toBe("frxEURUSD");
  });

  it("formats quotes with the feed pip size", () => {
    expect(formatQuote(1.23456, 5)).toBe("1.23456");
  });
});

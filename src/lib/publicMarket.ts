export type PublicQuote = {
  symbol: string;
  quote: number;
  epoch: number;
  pipSize: number;
  closed: boolean;
};

export type ChartPoint = {
  epoch: number;
  quote: number;
};

export type SocketStatus = "connecting" | "live" | "offline";

export const PUBLIC_WS = "wss://api.derivws.com/trading/v1/options/ws/public";

export const TICKER_MARKETS = [
  { symbol: "1HZ75V", label: "Volatility 75 (1s)" },
  { symbol: "1HZ100V", label: "Volatility 100 (1s)" },
  { symbol: "R_75", label: "Volatility 75" },
  { symbol: "frxXAUUSD", label: "Gold" },
  { symbol: "frxEURUSD", label: "EUR/USD" },
  { symbol: "cryBTCUSD", label: "BTC/USD" }
] as const;

export const EDUCATION_LABEL = "Live public market data for education. Not a trading signal.";

function asNumber(value: unknown): number {
  return typeof value === "number" ? value : Number(value);
}

export function parsePublicTick(payload: unknown): PublicQuote | null {
  if (!payload || typeof payload !== "object") return null;
  const body = payload as {
    error?: unknown;
    tick?: { symbol?: unknown; quote?: unknown; epoch?: unknown; pip_size?: unknown };
  };
  if (body.error) return null;
  const tick = body.tick;
  if (!tick) return null;
  const symbol = typeof tick.symbol === "string" ? tick.symbol : "";
  const quote = asNumber(tick.quote);
  const epoch = asNumber(tick.epoch);
  const pipSize = asNumber(tick.pip_size);
  if (!symbol || !Number.isFinite(quote) || !Number.isFinite(epoch)) return null;
  return {
    symbol,
    quote,
    epoch,
    pipSize: Number.isFinite(pipSize) && pipSize >= 0 ? pipSize : 2,
    closed: false
  };
}

export function parseHistoryQuote(payload: unknown): PublicQuote | null {
  if (!payload || typeof payload !== "object") return null;
  const body = payload as {
    error?: unknown;
    pip_size?: unknown;
    echo_req?: { ticks_history?: unknown };
    history?: { prices?: unknown; times?: unknown };
    candles?: unknown;
  };
  if (body.error) return null;
  const symbol = typeof body.echo_req?.ticks_history === "string" ? body.echo_req.ticks_history : "";
  const pipSizeRaw = asNumber(body.pip_size);
  const pipSize = Number.isFinite(pipSizeRaw) && pipSizeRaw >= 0 ? pipSizeRaw : 2;
  if (!symbol) return null;

  const prices = Array.isArray(body.history?.prices) ? body.history.prices : [];
  const times = Array.isArray(body.history?.times) ? body.history.times : [];
  if (prices.length) {
    const quote = asNumber(prices[prices.length - 1]);
    const epoch = asNumber(times[times.length - 1]);
    if (!Number.isFinite(quote)) return null;
    return {
      symbol,
      quote,
      epoch: Number.isFinite(epoch) ? epoch : Math.floor(Date.now() / 1000),
      pipSize,
      closed: false
    };
  }

  const candles = Array.isArray(body.candles) ? body.candles : [];
  const last = candles[candles.length - 1] as { close?: unknown; epoch?: unknown } | undefined;
  if (!last) return null;
  const quote = asNumber(last.close);
  const epoch = asNumber(last.epoch);
  if (!Number.isFinite(quote)) return null;
  return {
    symbol,
    quote,
    epoch: Number.isFinite(epoch) ? epoch : Math.floor(Date.now() / 1000),
    pipSize,
    closed: true
  };
}

export function parseTickSeries(payload: unknown): ChartPoint[] {
  if (!payload || typeof payload !== "object") return [];
  const body = payload as {
    error?: unknown;
    history?: { prices?: unknown; times?: unknown };
    tick?: { quote?: unknown; epoch?: unknown };
  };
  if (body.error) return [];
  if (body.tick) {
    const quote = asNumber(body.tick.quote);
    const epoch = asNumber(body.tick.epoch);
    if (!Number.isFinite(quote) || !Number.isFinite(epoch)) return [];
    return [{ epoch, quote }];
  }
  const prices = Array.isArray(body.history?.prices) ? body.history.prices : [];
  const times = Array.isArray(body.history?.times) ? body.history.times : [];
  const points: ChartPoint[] = [];
  const length = Math.min(prices.length, times.length);
  for (let index = 0; index < length; index += 1) {
    const quote = asNumber(prices[index]);
    const epoch = asNumber(times[index]);
    if (Number.isFinite(quote) && Number.isFinite(epoch)) points.push({ epoch, quote });
  }
  return points;
}

export function closedSymbolFromError(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const body = payload as { error?: { code?: unknown }; echo_req?: { ticks?: unknown; ticks_history?: unknown } };
  if (body.error?.code !== "MarketIsClosed") return null;
  if (typeof body.echo_req?.ticks === "string") return body.echo_req.ticks;
  if (typeof body.echo_req?.ticks_history === "string") return body.echo_req.ticks_history;
  return null;
}

export function formatQuote(quote: number, pipSize: number): string {
  if (!Number.isFinite(quote)) return "—";
  const digits = Number.isInteger(pipSize) && pipSize >= 0 && pipSize <= 8 ? pipSize : 2;
  return quote.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

type MarketHandlers = {
  onQuote: (quote: PublicQuote) => void;
  onStatus: (status: SocketStatus) => void;
  onSeries?: (points: ChartPoint[], replace: boolean) => void;
};

export function subscribePublicMarkets(
  symbols: readonly string[],
  handlers: MarketHandlers,
  options: { chartSymbol?: string; chartCount?: number } = {},
  socketFactory: (url: string) => WebSocket = (url) => new WebSocket(url)
): () => void {
  let closed = false;
  let socket: WebSocket | null = null;
  let pingTimer = 0;
  let retryTimer = 0;
  let attempt = 0;
  const unique = [...new Set(symbols.filter(Boolean))];
  const chartSymbol = options.chartSymbol;
  const chartCount = options.chartCount ?? 80;

  const stopTimers = () => {
    window.clearInterval(pingTimer);
    window.clearTimeout(retryTimer);
    pingTimer = 0;
    retryTimer = 0;
  };

  const connect = () => {
    if (closed) return;
    handlers.onStatus("connecting");
    const next = socketFactory(PUBLIC_WS);
    socket = next;

    next.addEventListener("open", () => {
      if (closed || socket !== next) return;
      attempt = 0;
      handlers.onStatus("live");
      unique.forEach((symbol, index) => {
        next.send(JSON.stringify({
          ticks_history: symbol,
          end: "latest",
          count: 2,
          style: "candles",
          granularity: 60,
          adjust_start_time: 1,
          req_id: index + 1
        }));
        next.send(JSON.stringify({ ticks: symbol, subscribe: 1, req_id: 100 + index }));
      });
      if (chartSymbol) {
        next.send(JSON.stringify({
          ticks_history: chartSymbol,
          end: "latest",
          count: chartCount,
          style: "ticks",
          subscribe: 1,
          req_id: 200
        }));
      }
      pingTimer = window.setInterval(() => {
        if (next.readyState !== WebSocket.OPEN) return;
        next.send(JSON.stringify({ ping: 1 }));
      }, 25_000);
    });

    next.addEventListener("message", (event) => {
      if (closed) return;
      try {
        const parsed = JSON.parse(String(event.data)) as {
          msg_type?: string;
          echo_req?: { ticks_history?: unknown; subscribe?: unknown };
        };
        const closedSymbol = closedSymbolFromError(parsed);
        if (closedSymbol) {
          handlers.onQuote({
            symbol: closedSymbol,
            quote: Number.NaN,
            epoch: Math.floor(Date.now() / 1000),
            pipSize: 2,
            closed: true
          });
        }
        const quote = parsePublicTick(parsed) ?? parseHistoryQuote(parsed);
        if (quote) handlers.onQuote(quote);
        if (handlers.onSeries && chartSymbol) {
          const historySymbol = typeof parsed.echo_req?.ticks_history === "string" ? parsed.echo_req.ticks_history : "";
          const tickSymbol = parsePublicTick(parsed)?.symbol;
          if (historySymbol === chartSymbol || tickSymbol === chartSymbol) {
            const series = parseTickSeries(parsed);
            if (series.length) handlers.onSeries(series, parsed.msg_type === "history");
          }
        }
      } catch {
        handlers.onStatus("offline");
      }
    });

    next.addEventListener("error", () => {
      if (!closed) handlers.onStatus("offline");
    });

    next.addEventListener("close", () => {
      stopTimers();
      if (closed) return;
      handlers.onStatus("offline");
      const delay = Math.min(15_000, 1_000 * 2 ** attempt);
      attempt += 1;
      retryTimer = window.setTimeout(connect, delay);
    });
  };

  connect();

  return () => {
    closed = true;
    stopTimers();
    socket?.close();
    socket = null;
  };
}

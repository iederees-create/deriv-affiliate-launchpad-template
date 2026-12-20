import { useEffect, useRef, useState } from "react";
import {
  EDUCATION_LABEL,
  formatQuote,
  subscribePublicMarkets,
  type ChartPoint,
  type SocketStatus
} from "../lib/publicMarket";

function drawChart(canvas: HTMLCanvasElement, points: ChartPoint[]) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 220;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  if (points.length < 2) {
    context.fillStyle = "#6e6e6e";
    context.font = "14px Inter, sans-serif";
    context.fillText("Waiting for public Volatility 75 (1s) ticks.", 16, height / 2);
    return;
  }
  const quotes = points.map((point) => point.quote);
  const min = Math.min(...quotes);
  const max = Math.max(...quotes);
  const span = max - min || 1;
  const padX = 12;
  const padY = 16;
  context.strokeStyle = "#eaecf0";
  context.beginPath();
  context.moveTo(padX, height - padY);
  context.lineTo(width - padX, height - padY);
  context.stroke();
  context.strokeStyle = "#ff444f";
  context.lineWidth = 2;
  context.beginPath();
  points.forEach((point, index) => {
    const x = padX + (index / (points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (point.quote - min) / span) * (height - padY * 2);
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.stroke();
}

export function LiveV75Chart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<SocketStatus>("connecting");
  const [points, setPoints] = useState<ChartPoint[]>([]);
  const last = points[points.length - 1];

  useEffect(() => {
    const stop = subscribePublicMarkets(
      ["1HZ75V"],
      {
        onQuote: () => undefined,
        onStatus: setStatus,
        onSeries: (series, replace) => {
          setPoints((current) => {
            const next = replace ? series : [...current, ...series];
            return next.slice(-120);
          });
        }
      },
      { chartSymbol: "1HZ75V", chartCount: 80 }
    );
    return stop;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawChart(canvas, points);
    const onResize = () => drawChart(canvas, points);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [points]);

  return (
    <figure className="live-chart">
      <figcaption>
        <strong>Volatility 75 (1s) · 1HZ75V</strong>
        <span>{last ? formatQuote(last.quote, 2) : "—"}</span>
        <em>{status === "live" ? "Live public ticks" : status === "connecting" ? "Connecting" : "Chart feed unavailable"}</em>
      </figcaption>
      <canvas ref={canvasRef} role="img" aria-label="Live public Volatility 75 (1s) tick chart for education" />
      <p className="fine-print">{EDUCATION_LABEL}</p>
    </figure>
  );
}

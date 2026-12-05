"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { OrderBook, seededRandom, type Level, type Side, type Trade } from "@/lib/orderbook";

const DEPTH = 7;
const START_MID = 10000; // ticks; 1 tick = $0.01, so $100.00
const SEED = 42;

type TapeTrade = Trade & { mine: boolean };

type Snapshot = {
  bids: Level[];
  asks: Level[];
  tape: TapeTrade[];
  orders: number;
  trades: number;
  volume: number;
  last: string;
};

const fmt = (ticks: number) => (ticks / 100).toFixed(2);

const describe = (id: number, what: string, trades: Trade[], rested: boolean) => {
  const filled = trades.reduce((s, t) => s + t.qty, 0);
  const outcome =
    trades.length === 0
      ? rested
        ? "rests in the book"
        : "nothing to match"
      : `${filled} filled in ${trades.length} trade${trades.length > 1 ? "s" : ""}`;
  return `#${id} ${what} → ${outcome}`;
};


export const OrderBookDemo = () => {
  const bookRef = useRef<OrderBook>();
  const rngRef = useRef<() => number>();
  const midRef = useRef(START_MID);
  const idRef = useRef(1);
  const statsRef = useRef({ orders: 0, trades: 0, volume: 0 });
  const tapeRef = useRef<TapeTrade[]>([]);
  const lastRef = useRef("");
  const rootRef = useRef<HTMLDivElement>(null);

  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [rate, setRate] = useState(12); // orders per second
  const [marketShare, setMarketShare] = useState(15); // percent of orders sent at market
  const marketShareRef = useRef(marketShare);
  marketShareRef.current = marketShare;

  const publish = useCallback(() => {
    const book = bookRef.current!;
    setSnap({
      bids: book.levels("buy", DEPTH),
      asks: book.levels("sell", DEPTH),
      tape: tapeRef.current.slice(0, 6),
      ...statsRef.current,
      last: lastRef.current,
    });
  }, []);

  const record = useCallback((trades: Trade[], mine: boolean) => {
    for (const t of trades) {
      statsRef.current.trades += 1;
      statsRef.current.volume += t.qty;
      tapeRef.current.unshift({ ...t, mine });
    }
    tapeRef.current = tapeRef.current.slice(0, 12);
  }, []);

  /** One simulated order: a cancel, a market order, or a limit order near the fair price. */
  const step = useCallback(() => {
    const book = bookRef.current!;
    const rng = rngRef.current!;
    const id = idRef.current++;
    statsRef.current.orders += 1;

    // The fair price drifts, so the book has to keep re-forming around it.
    if (rng() < 0.12) midRef.current += rng() < 0.5 ? -1 : 1;
    const mid = midRef.current;

    const resting = book.restingIds();
    const r = rng();
    if (r < 0.22 && resting.length > 45) {
      const victim = resting[Math.floor(rng() * resting.length)];
      book.cancel(victim);
      lastRef.current = `#${id} cancel #${victim} → removed from its queue`;
      return;
    }

    const side: Side = rng() < 0.5 ? "buy" : "sell";
    const qty = 10 * (1 + Math.floor(rng() * 5));
    if (r < 0.22 + (marketShareRef.current / 100) * 0.5) {
      const trades = book.market(id, side, qty);
      record(trades, false);
      lastRef.current = describe(id, `market ${side} ${qty}`, trades, false);
      return;
    }

    // Most limit orders join their own side a few ticks back; a few cross the spread.
    const aggressive = rng() < 0.06;
    const offset = Math.floor(-Math.log(1 - rng()) * 1.6);
    const price =
      side === "buy"
        ? aggressive
          ? mid + offset
          : mid - 1 - offset
        : aggressive
        ? mid - offset
        : mid + 1 + offset;
    const trades = book.limit(id, side, price, qty);
    record(trades, false);
    const filled = trades.reduce((s, t) => s + t.qty, 0);
    lastRef.current = describe(id, `limit ${side} ${qty} @ ${fmt(price)}`, trades, filled < qty);
  }, [record]);


  const reset = useCallback(() => {
    bookRef.current = new OrderBook();
    rngRef.current = seededRandom(SEED);
    midRef.current = START_MID;
    idRef.current = 1;
    statsRef.current = { orders: 0, trades: 0, volume: 0 };
    tapeRef.current = [];
    // Fill the book before showing it, so it never starts empty.
    for (let i = 0; i < 160; i++) step();
    lastRef.current = "Book seeded with 160 orders. Press play, or trade yourself.";
    publish();
  }, [step, publish]);

  useEffect(() => {
    reset();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduce);
  }, [reset]);

  // Only run while the panel is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return;
    const timer = window.setInterval(() => {
      step();
      publish();
    }, 1000 / rate);
    return () => window.clearInterval(timer);
  }, [playing, onScreen, rate, step, publish]);

  const trade = (side: Side) => {
    const book = bookRef.current!;
    const id = idRef.current++;
    statsRef.current.orders += 1;
    const trades = book.market(id, side, 50);
    record(trades, true);
    lastRef.current = describe(id, `YOU market ${side} 50`, trades, false);
    publish();
  };

  if (!snap) return <div ref={rootRef} className="h-[480px]" />;

  const maxQty = Math.max(1, ...snap.bids.map((l) => l.qty), ...snap.asks.map((l) => l.qty));
  const bestBid = snap.bids[0]?.price;
  const bestAsk = snap.asks[0]?.price;
  const spread = bestBid !== undefined && bestAsk !== undefined ? bestAsk - bestBid : undefined;
  const asksTopDown = [...snap.asks].reverse();

  const row = (level: Level, side: Side) => (
    <div key={`${side}${level.price}`} className="relative grid grid-cols-3 px-4 py-[3px] tabular-nums">
      <div
        className={`absolute inset-y-0 right-0 ${side === "buy" ? "bg-emerald-400/15" : "bg-rose-400/15"}`}
        style={{ width: `${(level.qty / maxQty) * 100}%`, transition: "width 150ms ease-out" }}
        aria-hidden="true"
      />
      <span className={`relative ${side === "buy" ? "text-emerald-300" : "text-rose-300"}`}>
        {fmt(level.price)}
      </span>
      <span className="relative text-right text-white/80">{level.qty}</span>
      <span className="relative text-right text-white/45">{level.orders}</span>
    </div>
  );

  return (
    <div ref={rootRef} className="text-xs">
      <div className="grid md:grid-cols-[1.25fr_1fr]">
        <div className="border-b md:border-b-0 md:border-r border-white/10 py-2" aria-label="Order book">
          <div className="grid grid-cols-3 px-4 pb-1 text-white/45 font-semibold">
            <span>Price</span>
            <span className="text-right">Size</span>
            <span className="text-right">Orders</span>
          </div>
          {asksTopDown.map((l) => (
            row(l, "sell")
          ))}
          <div className="px-4 py-1.5 my-1 border-y border-white/10 text-white/60 flex justify-between">
            <span>Spread</span>
            <span className="tabular-nums text-white">
              {spread !== undefined ? `${spread} tick${spread === 1 ? "" : "s"}` : "—"}
            </span>
          </div>
          {snap.bids.map((l) => (
            row(l, "buy")
          ))}
        </div>

        <div className="flex flex-col py-2">
          <div className="px-4 pb-1 text-white/45 font-semibold">Trades</div>
          <ul className="flex-1 min-h-[132px]" aria-live="off">
            {snap.tape.length === 0 && (
              <li className="px-4 py-[3px] text-white/45">No trades yet</li>
            )}
            {snap.tape.map((t, i) => (
              <li
                key={t.id}
                className={`px-4 py-[3px] flex justify-between tabular-nums ${
                  i === 0 ? "bg-white/[0.06]" : ""
                } ${t.mine ? "text-amber-200" : ""}`}
              >
                <span className={t.aggressor === "buy" ? "text-emerald-300" : "text-rose-300"}>
                  {t.aggressor === "buy" ? "▲" : "▼"} {fmt(t.price)}
                </span>
                <span className="text-white/80">
                  {t.qty}
                  {t.mine && <span className="ml-1.5 text-amber-200 font-semibold">you</span>}
                </span>
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-3 gap-1 px-4 pt-2 mt-1 border-t border-white/10 text-white/50">
            <div>
              <dt>Orders</dt>
              <dd className="text-white tabular-nums">{snap.orders.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Trades</dt>
              <dd className="text-white tabular-nums">{snap.trades.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Volume</dt>
              <dd className="text-white tabular-nums">{snap.volume.toLocaleString()}</dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="px-4 py-2 border-t border-white/10 text-white/60 font-mono truncate" aria-live="polite">
        {snap.last}
      </p>

      <div className="px-4 py-3 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="h-8 px-3 rounded-lg border border-white/15 font-semibold hover:bg-white/10 active:scale-[.97] transition"
          aria-pressed={playing}
        >
          {playing ? "❚❚ Pause" : "▶ Play"}
        </button>
        {!playing && (
          <button
            type="button"
            onClick={() => {
              step();
              publish();
            }}
            className="h-8 px-3 rounded-lg border border-white/15 font-semibold hover:bg-white/10 active:scale-[.97] transition"
          >
            Step
          </button>
        )}
        <button
          type="button"
          onClick={() => trade("buy")}
          className="h-8 px-3 rounded-lg bg-emerald-400/15 text-emerald-200 font-semibold hover:bg-emerald-400/25 active:scale-[.97] transition"
        >
          Buy 50
        </button>
        <button
          type="button"
          onClick={() => trade("sell")}
          className="h-8 px-3 rounded-lg bg-rose-400/15 text-rose-200 font-semibold hover:bg-rose-400/25 active:scale-[.97] transition"
        >
          Sell 50
        </button>
        <button
          type="button"
          onClick={reset}
          className="h-8 px-2 text-white/60 hover:text-white font-semibold"
        >
          Reset
        </button>
        <label className="flex items-center gap-2 text-white/60">
          Speed
          <input
            type="range"
            min={2}
            max={40}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-20 h-6 accent-emerald-300"
            aria-valuetext={`${rate} orders per second`}
          />
          <span className="tabular-nums text-white w-10">{rate}/s</span>
        </label>
        <label className="flex items-center gap-2 text-white/60">
          Market orders
          <input
            type="range"
            min={0}
            max={60}
            value={marketShare}
            onChange={(e) => setMarketShare(Number(e.target.value))}
            className="w-20 h-6 accent-sky-400"
            aria-valuetext={`${marketShare} percent`}
          />
          <span className="tabular-nums text-white w-8">{marketShare}%</span>
        </label>
      </div>
    </div>
  );
};

// A small price-time priority order book: the same matching rules as the C++ engine
// (github.com/NathanChung4/cpp-matching-engine), ported to TypeScript so it can run
// in the browser at a speed people can watch.

export type Side = "buy" | "sell";

export type Trade = {
  id: number;
  price: number; // in ticks
  qty: number;
  aggressor: Side;
  takerId: number;
  makerId: number;
};

type Resting = { id: number; qty: number };

export type Level = { price: number; qty: number; orders: number };

export class OrderBook {
  private bids = new Map<number, Resting[]>();
  private asks = new Map<number, Resting[]>();
  private where = new Map<number, { side: Side; price: number }>();
  private nextTradeId = 1;

  // Sorted price lists, kept small by the simulation so a sort per change is fine here.
  private bidPrices: number[] = [];
  private askPrices: number[] = [];

  bestBid(): number | undefined {
    return this.bidPrices[0];
  }
  bestAsk(): number | undefined {
    return this.askPrices[0];
  }

  /** Limit order: match against the other side while it crosses, rest the remainder. */
  limit(id: number, side: Side, price: number, qty: number): Trade[] {
    const trades = this.match(id, side, qty, price);
    const filled = trades.reduce((s, t) => s + t.qty, 0);
    const left = qty - filled;
    if (left > 0) this.rest(id, side, price, left);
    return trades;
  }

  /** Market order: match at any price; anything left is dropped (never rests). */
  market(id: number, side: Side, qty: number): Trade[] {
    return this.match(id, side, qty, undefined);
  }

  /** Cancel a resting order. Returns false if it already traded or never existed. */
  cancel(id: number): boolean {
    const at = this.where.get(id);
    if (!at) return false;
    const book = at.side === "buy" ? this.bids : this.asks;
    const queue = book.get(at.price);
    if (!queue) return false;
    const i = queue.findIndex((o) => o.id === id);
    if (i >= 0) queue.splice(i, 1);
    if (queue.length === 0) this.removeLevel(at.side, at.price);
    this.where.delete(id);
    return true;
  }

  restingIds(): number[] {
    return Array.from(this.where.keys());
  }

  levels(side: Side, depth: number): Level[] {
    const prices = side === "buy" ? this.bidPrices : this.askPrices;
    const book = side === "buy" ? this.bids : this.asks;
    return prices.slice(0, depth).map((price) => {
      const q = book.get(price)!;
      return { price, qty: q.reduce((s, o) => s + o.qty, 0), orders: q.length };
    });
  }

  private match(id: number, side: Side, qty: number, limit: number | undefined): Trade[] {
    const trades: Trade[] = [];
    const book = side === "buy" ? this.asks : this.bids;
    const prices = side === "buy" ? this.askPrices : this.bidPrices;
    let left = qty;
    while (left > 0 && prices.length > 0) {
      const best = prices[0];
      const crosses =
        limit === undefined || (side === "buy" ? best <= limit : best >= limit);
      if (!crosses) break;
      const queue = book.get(best)!;
      // Time priority: the oldest order at the best price trades first.
      while (left > 0 && queue.length > 0) {
        const maker = queue[0];
        const q = Math.min(left, maker.qty);
        trades.push({
          id: this.nextTradeId++,
          price: best,
          qty: q,
          aggressor: side,
          takerId: id,
          makerId: maker.id,
        });
        maker.qty -= q;
        left -= q;
        if (maker.qty === 0) {
          queue.shift();
          this.where.delete(maker.id);
        }
      }
      if (queue.length === 0) this.removeLevel(side === "buy" ? "sell" : "buy", best);
    }
    return trades;
  }

  private rest(id: number, side: Side, price: number, qty: number) {
    const book = side === "buy" ? this.bids : this.asks;
    let queue = book.get(price);
    if (!queue) {
      queue = [];
      book.set(price, queue);
      const prices = side === "buy" ? this.bidPrices : this.askPrices;
      prices.push(price);
      prices.sort(side === "buy" ? (a, b) => b - a : (a, b) => a - b);
    }
    queue.push({ id, qty });
    this.where.set(id, { side, price });
  }

  private removeLevel(side: Side, price: number) {
    const book = side === "buy" ? this.bids : this.asks;
    book.delete(price);
    // Edit the sorted list in place: match() holds a reference to it while it sweeps levels.
    const prices = side === "buy" ? this.bidPrices : this.askPrices;
    const i = prices.indexOf(price);
    if (i >= 0) prices.splice(i, 1);
  }
}

/** Small seeded random number generator (mulberry32), so a reset replays the same flow. */
export function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tests for the order book behind the live demo. Run with `npm test`
// (Node's built-in test runner, which can read TypeScript directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import { OrderBook, seededRandom, type Side } from "../src/lib/orderbook.ts";

const fills = (trades: { makerId: number; qty: number; price: number }[]) =>
  trades.map((t) => [t.makerId, t.qty, t.price]);

test("the oldest order at the best price trades first", () => {
  const book = new OrderBook();
  book.limit(1, "sell", 101, 10);
  book.limit(2, "sell", 101, 5);
  book.limit(3, "sell", 102, 10);
  const trades = book.limit(4, "buy", 101, 12);
  assert.deepEqual(fills(trades), [
    [1, 10, 101],
    [2, 2, 101],
  ]);
  assert.equal(book.levels("sell", 5)[0].qty, 3);
});

test("a limit order never trades through its price and rests the remainder", () => {
  const book = new OrderBook();
  book.limit(1, "sell", 101, 10);
  book.limit(2, "sell", 103, 10);
  const trades = book.limit(3, "buy", 102, 15);
  assert.deepEqual(fills(trades), [[1, 10, 101]]);
  assert.equal(book.bestBid(), 102);
  assert.equal(book.levels("buy", 1)[0].qty, 5);
  assert.equal(book.bestAsk(), 103);
});

test("a market order sweeps levels in price order and never rests", () => {
  const book = new OrderBook();
  book.limit(1, "sell", 101, 5);
  book.limit(2, "sell", 102, 10);
  const trades = book.market(3, "buy", 100);
  assert.deepEqual(fills(trades), [
    [1, 5, 101],
    [2, 10, 102],
  ]);
  assert.equal(book.bestAsk(), undefined);
  assert.equal(book.bestBid(), undefined);
});

test("cancel removes a resting order once", () => {
  const book = new OrderBook();
  book.limit(1, "buy", 99, 10);
  assert.ok(book.cancel(1));
  assert.ok(!book.cancel(1));
  assert.equal(book.bestBid(), undefined);
});

test("random flow: the book never crosses and no quantity is created or lost", () => {
  const rng = seededRandom(7);
  const book = new OrderBook();
  const resting = () =>
    (["buy", "sell"] as Side[])
      .flatMap((s) => book.levels(s, 1e9))
      .reduce((sum, l) => sum + l.qty, 0);
  let sent = 0;
  let traded = 0;
  let cancelled = 0;
  for (let id = 1; id <= 20000; id++) {
    if (rng() < 0.2) {
      const ids = book.restingIds();
      if (ids.length) {
        const before = resting();
        book.cancel(ids[Math.floor(rng() * ids.length)]);
        cancelled += before - resting();
      }
      continue;
    }
    const side: Side = rng() < 0.5 ? "buy" : "sell";
    const qty = 1 + Math.floor(rng() * 9);
    const price = 100 + Math.floor(rng() * 11);
    sent += qty;
    // Each traded unit leaves both the taker's order and the maker's resting order.
    traded += 2 * book.limit(id, side, price, qty).reduce((sum, t) => sum + t.qty, 0);
    const bid = book.bestBid();
    const ask = book.bestAsk();
    if (bid !== undefined && ask !== undefined) assert.ok(bid < ask, "book crossed");
  }
  assert.equal(sent, traded + resting() + cancelled);
});

test("the same seed replays the same numbers", () => {
  const a = seededRandom(42);
  const b = seededRandom(42);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
});

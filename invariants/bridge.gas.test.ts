import assert from "node:assert/strict";
import test from "node:test";
import { emptyBridge, fulfill, requestRandomness } from "./bridge.ts";

const SEED = "ab".repeat(32);

test("gas 49999 is refused, 50000 is kept, and a fulfill does not free a seat", () => {
  const vrf = emptyBridge("chainlink_vrf", "orng");
  const low = requestRandomness(vrf, {
    assoc: "job:1",
    seedOrKeyHash: SEED,
    callbackGasLimit: 49_999,
  });
  assert.equal(low.plan.ok, false);
  if (!low.plan.ok) assert.equal(low.plan.reason, "bad gas");

  const edge = requestRandomness(vrf, {
    assoc: "job:1",
    seedOrKeyHash: SEED,
    callbackGasLimit: 50_000,
  });
  assert.equal(edge.plan.ok, true);
  if (edge.plan.ok && edge.plan.unsigned.target === "vrf_coordinator") {
    assert.equal(edge.plan.unsigned.callbackGasLimit, 50_000);
    assert.equal(edge.plan.unsigned.sent, false);
  }
  const high = requestRandomness(vrf, {
    assoc: "job:1",
    seedOrKeyHash: SEED,
    callbackGasLimit: 2_500_000,
  });
  assert.equal(high.plan.ok, true);
  const over = requestRandomness(vrf, {
    assoc: "job:1",
    seedOrKeyHash: SEED,
    callbackGasLimit: 2_500_001,
  });
  assert.equal(over.plan.ok, false);

  let state = emptyBridge();
  for (let i = 0; i < 32; i++) {
    const next = requestRandomness(state, { assoc: "job:" + i, seedOrKeyHash: SEED });
    assert.equal(next.plan.ok, true);
    state = next.state;
  }
  const full = requestRandomness(state, { assoc: "job:full", seedOrKeyHash: SEED });
  assert.equal(full.plan.ok, false);
  const done = fulfill(state, 1, "ab".repeat(8));
  assert.equal(done.ok, true);
  if (!done.ok) return;
  assert.equal(done.state.open.size, 32);
  const still = requestRandomness(done.state, { assoc: "job:full", seedOrKeyHash: SEED });
  assert.equal(still.plan.ok, false);
  if (!still.plan.ok) assert.equal(still.plan.reason, "capacity");
});

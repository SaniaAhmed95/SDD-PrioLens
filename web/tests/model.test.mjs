import test from "node:test";
import assert from "node:assert/strict";
import { score, ranked, matches, sample, checkHealth } from "../src/model.ts";
test("preview and half-up rounding", () => {
  assert.equal(score(["250", "4", "80", "3"]), 266.67);
  assert.equal(score(["201", "1", "50", "100"]), 1.01);
});
test("unscored and invalid vs zero", () => {
  for (const v of [
    ["", "1", "100", "2"],
    ["1", "6", "100", "1"],
    ["1", "2", "80", "0"],
  ])
    assert.equal(score(v), null);
  assert.equal(score(["0", "1", "100", "2"]), 0);
});
test("shared rank and stable keys before unscored", () => {
  const rows = ranked([
    sample[11],
    { ...sample[0], key: "IDEA-200" },
    sample[0],
  ]);
  assert.deepEqual(
    rows.map((i) => i.rank),
    [1, 1, null],
  );
  assert.equal(rows[0].key, "IDEA-101");
});
test("combined search and filters", () => {
  assert.ok(matches(sample[0], "idea-101", "Integrations", "Scored"));
  assert.ok(!matches(sample[0], "Bulk", "", "Unscored"));
});
test("health failure and recovery", async (t) => {
  const f = t.mock.method(globalThis, "fetch", async () => {
    throw Error();
  });
  assert.equal(await checkHealth(), false);
  f.mock.mockImplementation(async () => Response.json({ status: "ok" }));
  assert.equal(await checkHealth(), true);
});

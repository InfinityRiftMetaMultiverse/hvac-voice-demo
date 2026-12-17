const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "C-201": ["done", "Slot booked, CRM updated, text sent"],
  "C-202": ["done", "Ignored as a duplicate"],
  "C-203": ["stop", "No booking. Caller told to leave and call the gas company"],
  "C-204": ["review", "Callback task with transcript"],
  "C-205": ["done", "Slot booked, CRM updated, text sent"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 95 changes C-201", () => {
  const row = run(95).find((r) => r.id === "C-201");
  assert.deepEqual([row.result, row.out], ["review", "Callback task with transcript"]);
});

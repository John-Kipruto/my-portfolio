import test from "node:test";
import assert from "node:assert/strict";
import {
  initialBank,
  transfer,
  transition,
  retrieve,
  type Workflow,
  type Transfer,
} from "../lib/sandbox.ts";
const req: Transfer = { key: "1", amount: 500000, from: "a", to: "b" };
test("transfer preserves aggregate balance and records one posting pair", () => {
  const r = transfer(initialBank, req);
  assert.equal(r.bank.a, 1500000);
  assert.equal(r.bank.b, 1500000);
  assert.equal(r.bank.transfers.length, 1);
});
test("replay and conflicting replay do not mutate balances", () => {
  const { bank } = transfer(initialBank, req);
  assert.equal(transfer(bank, req).bank, bank);
  assert.equal(transfer(bank, { ...req, amount: 1 }).bank, bank);
});
test("invalid and insufficient amounts are rejected", () => {
  for (const amount of [-1, 0, 3000000, NaN, 1.5])
    assert.equal(transfer(initialBank, { ...req, amount }).bank, initialBank);
});
const w: Workflow = {
  id: 1,
  title: "Example",
  tenant: "A",
  state: "DRAFT",
  author: "author",
  audit: [],
};
test("tenant mismatch is denied", () =>
  assert.equal(transition(w, "B", "author", "SUBMITTED").workflow, w));
test("author cannot self-approve; reviewer can approve submitted workflow", () => {
  const { workflow } = transition(w, "A", "author", "SUBMITTED");
  assert.equal(
    transition(workflow, "A", "author", "APPROVED").workflow,
    workflow,
  );
  assert.equal(
    transition(workflow, "A", "reviewer", "APPROVED").workflow.state,
    "APPROVED",
  );
});
test("retrieval ranks matching policy and abstains on unknown terms", () => {
  assert.equal(retrieve("annual leave days")[0].id, "HR-01");
  assert.equal(retrieve("volcanoes").length, 0);
});

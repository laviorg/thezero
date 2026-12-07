import assert from "node:assert/strict";
import { test } from "node:test";
import { brlToCents, monthlyUseCost } from "./repair-cost.ts";

test("compares the hypothetical repair and replacement costs in centavos", () => {
  assert.equal(monthlyUseCost(60000, 12), 5000);
  assert.equal(monthlyUseCost(180000, 36), 5000);
  assert.equal(monthlyUseCost(100, 3), 33);
  assert.equal(monthlyUseCost(0, 12), 0);
});

test("rejects incomplete or invalid entries", () => {
  for (const value of ["", "12,345", "-2", "1e4", "1.000,00", "NaN"]) assert.equal(brlToCents(value), null);
  assert.equal(brlToCents(" 900,5 "), 90050);
  assert.equal(brlToCents("900.05"), 90005);
  assert.equal(monthlyUseCost(120000, 0), null);
  assert.equal(monthlyUseCost(120000, 121), null);
  assert.equal(monthlyUseCost(120000, 1.5), null);
});

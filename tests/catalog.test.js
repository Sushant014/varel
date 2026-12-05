import test from "node:test";
import assert from "node:assert/strict";
import { foodLabelTemplate, getCartCount, getCartSubtotal, products } from "../src/catalog.js";

test("cart count sums quantities rather than distinct products", () => {
  assert.equal(getCartCount({ almonds: 2, dates: 1 }), 3);
  assert.equal(getCartCount({}), 0);
});

test("cart subtotal uses known sample prices and ignores removed products", () => {
  assert.equal(getCartSubtotal({ almonds: 2, dates: 1 }), 2 * products[0].price + products[4].price);
  assert.equal(getCartSubtotal({ unknown: 9 }), 0);
});

test("sample products expose the full blank food-label configuration", () => {
  for (const product of products) {
    assert.deepEqual(Object.keys(product.disclosures), Object.keys(foodLabelTemplate));
    assert.ok(Object.values(product.disclosures).every((value) => value === ""));
  }
});

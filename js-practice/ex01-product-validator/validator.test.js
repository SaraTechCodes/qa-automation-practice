import { test } from "node:test";
import assert from "node:assert/strict";
import {
  getProductErrors,
  isValidProduct,
  getValidAvailableProducts,
} from "./validator.js";

test("accepts a valid product in stock", () => {
  const product = { name: "Yoga Mat", price: 450, inStock: true };
  assert.deepEqual(getProductErrors(product), []);
  assert.equal(isValidProduct(product), true);
});

test("rejects non-objects and arrays as product", () => {
  assert.deepEqual(getProductErrors(null), [
    "[BAD_TYPE] product=null (object), expected object",
  ]);
  assert.deepEqual(getProductErrors(undefined), [
    "[BAD_TYPE] product=undefined (undefined), expected object",
  ]);
  assert.deepEqual(getProductErrors("invalid"), [
    "[BAD_TYPE] product=invalid (string), expected object",
  ]);
  assert.deepEqual(getProductErrors([]), [
    "[BAD_TYPE] product= (object), expected object",
  ]);
});

test("detects negative and zero prices as OUT_OF_RANGE", () => {
  assert.deepEqual(
    getProductErrors({ name: "Water Bottle", price: -50, inStock: true }),
    ["[OUT_OF_RANGE] price=-50"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Fitness Tracker", price: 0, inStock: true }),
    ["[OUT_OF_RANGE] price=0"]
  );
});

test("detects invalid types in price, inStock, and name", () => {
  assert.deepEqual(
    getProductErrors({ name: "Jump Rope", price: "300", inStock: true }),
    ["[BAD_TYPE] price=300 is string"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Gloves", price: "-10", inStock: true }),
    ["[BAD_TYPE] price=-10 is string"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Mystery Box", price: null, inStock: true }),
    ["[BAD_TYPE] price=null is object"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Gift Card", price: undefined, inStock: true }),
    ["[BAD_TYPE] price=undefined is undefined"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Pack Error", price: Infinity, inStock: true }),
    ["[BAD_TYPE] price=Infinity is number"]
  );
  assert.deepEqual(
    getProductErrors({ name: "Foam Roller", price: 300, inStock: "false" }),
    ["[BAD_TYPE] inStock=false is string"]
  );
  assert.deepEqual(
    getProductErrors({ name: 123, price: 300, inStock: true }),
    ["[BAD_TYPE] name=123 is number"]
  );
});

test("detects empty or whitespace-only name as EMPTY", () => {
  assert.deepEqual(
    getProductErrors({ name: "", price: 350, inStock: true }),
    ['[EMPTY] name=""']
  );
  assert.deepEqual(
    getProductErrors({ name: "   ", price: 350, inStock: true }),
    ['[EMPTY] name="   "']
  );
});

test("filters only valid and available products", () => {
  const sample = [
    { name: "Yoga Mat", price: 450, inStock: true },
    { name: "Resistance Band", price: 200, inStock: false },
    { name: "Broken Item", price: "gratis", inStock: true },
  ];
  const result = getValidAvailableProducts(sample);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Yoga Mat");
});

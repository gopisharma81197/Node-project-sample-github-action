const test = require("node:test");
const assert = require("node:assert/strict");
const { add, greet } = require("../src/app");

test("add() returns the sum of two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("greet() returns a greeting", () => {
  assert.equal(greet("GitHub Actions"), "Hello, GitHub Actions!");
});

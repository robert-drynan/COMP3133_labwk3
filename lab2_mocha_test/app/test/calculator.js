const assert = require("assert");
const calc = require("../calculator");

describe("Calculator Tests", () => {

  describe("Add", () => {
    it("add(5,2) should return 7 (PASS)", () => {
      assert.strictEqual(calc.add(5, 2), 7);
    });

    it("add(5,2) should NOT return 8 (FAIL)", () => {
      assert.notStrictEqual(calc.add(5, 2), 8);
    });
  });

  describe("Sub", () => {
    it("sub(5,2) should return 3 (PASS)", () => {
      assert.strictEqual(calc.sub(5, 2), 3);
    });

    it("sub(5,2) should NOT return 5 (FAIL)", () => {
      assert.notStrictEqual(calc.sub(5, 2), 5);
    });
  });

  describe("Mul", () => {
    it("mul(5,2) should return 10 (PASS)", () => {
      assert.strictEqual(calc.mul(5, 2), 10);
    });

    it("mul(5,2) should NOT return 12 (FAIL)", () => {
      assert.notStrictEqual(calc.mul(5, 2), 12);
    });
  });

  describe("Div", () => {
    it("div(10,2) should return 5 (PASS)", () => {
      assert.strictEqual(calc.div(10, 2), 5);
    });

    it("div(10,2) should NOT return 2 (FAIL)", () => {
      assert.notStrictEqual(calc.div(10, 2), 2);
    });
  });

});
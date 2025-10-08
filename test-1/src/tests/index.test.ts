import { describe, expect, it } from "@jest/globals";
import { sum, multiply } from "../index";

describe("sum", () => {
  it(`it should return sum of two numbers`, () => {
    expect(sum(1, 2)).toBe(3);
  });
});

describe("multiply", () => {
  it(`it should multiply two numbers`, () => {
    expect(multiply(3, 2)).toBe(6);
  });
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const index_1 = require("../index");
(0, globals_1.describe)("sum", () => {
    (0, globals_1.it)(`it should return sum of two numbers`, () => {
        (0, globals_1.expect)((0, index_1.sum)(1, 2)).toBe(3);
    });
});

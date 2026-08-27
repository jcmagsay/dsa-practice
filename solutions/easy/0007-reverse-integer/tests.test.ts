import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 7,
  slug: "reverse-integer",
  title: "Reverse Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reverse-integer/",
  solve,
  tests: {
    obvious: [
      { name: "positive", input: [123], expected: 321 },
      { name: "negative", input: [-123], expected: -321 },
      { name: "four positive digits", input: [9876], expected: 6789 },
      { name: "negative with an interior zero", input: [-908], expected: -809 },
      {
        name: "large result still in range",
        input: [1463847412],
        expected: 2147483641,
      },
    ],
    edgeCases: [
      { name: "drops leading zeroes", input: [120], expected: 21 },
      { name: "zero", input: [0], expected: 0 },
      { name: "32-bit overflow", input: [1534236469], expected: 0 },
      { name: "negative 32-bit overflow", input: [-1563847412], expected: 0 },
      {
        name: "minimum 32-bit integer reverses out of range",
        input: [-2147483648],
        expected: 0,
      },
    ],
  },
};
DsaSolutions.register(s);

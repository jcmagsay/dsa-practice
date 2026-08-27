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
    ],
    edgeCases: [
      { name: "drops leading zeroes", input: [120], expected: 21 },
      { name: "zero", input: [0], expected: 0 },
      { name: "32-bit overflow", input: [1534236469], expected: 0 },
    ],
  },
};
DsaSolutions.register(s);

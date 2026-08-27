import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 13,
  slug: "roman-to-integer",
  title: "Roman to Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/roman-to-integer/",
  solve,
  tests: {
    obvious: [
      { name: "additive", input: ["III"], expected: 3 },
      { name: "subtractive", input: ["MCMXCIV"], expected: 1994 },
    ],
    edgeCases: [
      { name: "single symbol", input: ["I"], expected: 1 },
      { name: "multiple subtractive pairs", input: ["XLIX"], expected: 49 },
      { name: "maximum", input: ["MMMCMXCIX"], expected: 3999 },
    ],
  },
};
DsaSolutions.register(s);

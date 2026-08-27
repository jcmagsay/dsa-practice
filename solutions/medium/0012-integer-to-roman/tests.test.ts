import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 12,
  slug: "integer-to-roman",
  title: "Integer to Roman",
  difficulty: "medium",
  url: "https://leetcode.com/problems/integer-to-roman/",
  solve,
  tests: {
    obvious: [
      { name: "additive", input: [58], expected: "LVIII" },
      { name: "mixed notation", input: [1994], expected: "MCMXCIV" },
    ],
    edgeCases: [
      { name: "minimum", input: [1], expected: "I" },
      { name: "all subtractive pairs", input: [944], expected: "CMXLIV" },
      { name: "maximum", input: [3999], expected: "MMMCMXCIX" },
    ],
  },
};
DsaSolutions.register(s);

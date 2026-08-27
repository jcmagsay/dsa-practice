import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 6,
  slug: "zigzag-conversion",
  title: "Zigzag Conversion",
  difficulty: "medium",
  url: "https://leetcode.com/problems/zigzag-conversion/",
  solve,
  tests: {
    obvious: [
      {
        name: "three rows",
        input: ["PAYPALISHIRING", 3],
        expected: "PAHNAPLSIIGYIR",
      },
    ],
    edgeCases: [
      {
        name: "four rows",
        input: ["PAYPALISHIRING", 4],
        expected: "PINALSIGYAHRPI",
      },
      { name: "one row", input: ["A", 1], expected: "A" },
      { name: "more rows than characters", input: ["AB", 5], expected: "AB" },
    ],
  },
};
DsaSolutions.register(s);

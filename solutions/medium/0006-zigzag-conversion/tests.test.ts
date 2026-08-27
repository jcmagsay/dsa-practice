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
      { name: "two-row cycle", input: ["ABCDEFG", 2], expected: "ACEGBDF" },
      {
        name: "three-row short alphabet",
        input: ["ABCDEFG", 3],
        expected: "AEBDFCG",
      },
      {
        name: "four-row short alphabet",
        input: ["ABCDEFG", 4],
        expected: "AGBFCED",
      },
      {
        name: "two rows with odd length",
        input: ["HELLO", 2],
        expected: "HLOEL",
      },
    ],
    edgeCases: [
      {
        name: "four rows",
        input: ["PAYPALISHIRING", 4],
        expected: "PINALSIGYAHRPI",
      },
      { name: "one row", input: ["ABCDE", 1], expected: "ABCDE" },
      { name: "more rows than characters", input: ["AB", 5], expected: "AB" },
      {
        name: "rows equal character count",
        input: ["ABC", 3],
        expected: "ABC",
      },
      {
        name: "maximum rows with one character",
        input: ["Z", 1000],
        expected: "Z",
      },
    ],
  },
};
DsaSolutions.register(s);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 8,
  slug: "string-to-integer-atoi",
  title: "String to Integer (atoi)",
  difficulty: "medium",
  url: "https://leetcode.com/problems/string-to-integer-atoi/",
  solve,
  tests: {
    obvious: [
      { name: "plain integer", input: ["42"], expected: 42 },
      { name: "leading whitespace and sign", input: ["   -42"], expected: -42 },
      { name: "explicit positive sign", input: ["+17"], expected: 17 },
      { name: "leading zeroes", input: ["00000123"], expected: 123 },
      {
        name: "stops before decimal fraction",
        input: ["3.14159"],
        expected: 3,
      },
    ],
    edgeCases: [
      { name: "stops at text", input: ["4193 with words"], expected: 4193 },
      { name: "invalid prefix", input: ["words and 987"], expected: 0 },
      {
        name: "clamps underflow",
        input: ["-91283472332"],
        expected: -2147483648,
      },
      { name: "only sign", input: ["+"], expected: 0 },
      {
        name: "clamps overflow",
        input: ["21474836460"],
        expected: 2147483647,
      },
    ],
  },
};
DsaSolutions.register(s);

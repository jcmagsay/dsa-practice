import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 10,
  slug: "regular-expression-matching",
  title: "Regular Expression Matching",
  difficulty: "hard",
  url: "https://leetcode.com/problems/regular-expression-matching/",
  solve,
  tests: {
    obvious: [
      { name: "literal mismatch", input: ["aa", "a"], expected: false },
      { name: "star repeats", input: ["aa", "a*"], expected: true },
    ],
    edgeCases: [
      { name: "dot star", input: ["ab", ".*"], expected: true },
      { name: "combined groups", input: ["aab", "c*a*b"], expected: true },
      {
        name: "must match whole string",
        input: ["mississippi", "mis*is*p*."],
        expected: false,
      },
      { name: "star matches zero", input: ["", "a*"], expected: true },
    ],
  },
};
DsaSolutions.register(s);

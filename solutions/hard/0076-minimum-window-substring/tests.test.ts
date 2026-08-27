import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 76,
  slug: "minimum-window-substring",
  title: "Minimum Window Substring",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-window-substring/",
  solve,
  tests: {
    obvious: [
      {
        name: "classic window",
        input: ["ADOBECODEBANC", "ABC"],
        expected: "BANC",
      },
      {
        name: "minimum window occurs at end",
        input: ["abdecfab", "abc"],
        expected: "cfab",
      },
      {
        name: "exact target permutation",
        input: ["xyyzyzyx", "xyz"],
        expected: "zyx",
      },
      {
        name: "three-character interior window",
        input: ["cabefgecdaecf", "cae"],
        expected: "aec",
      },
      { name: "two-character suffix", input: ["bba", "ab"], expected: "ba" },
    ],
    edgeCases: [
      { name: "exact match", input: ["a", "a"], expected: "a" },
      { name: "impossible", input: ["a", "aa"], expected: "" },
      {
        name: "respects duplicate need",
        input: ["aaab", "aab"],
        expected: "aab",
      },
      { name: "case sensitive", input: ["aA", "A"], expected: "A" },
      {
        name: "all target characters identical",
        input: ["aaaaa", "aaa"],
        expected: "aaa",
      },
    ],
  },
};
DsaSolutions.register(s);

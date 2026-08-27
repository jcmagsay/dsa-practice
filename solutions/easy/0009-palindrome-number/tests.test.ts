import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 9,
  slug: "palindrome-number",
  title: "Palindrome Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/palindrome-number/",
  solve,
  tests: {
    obvious: [
      { name: "palindrome", input: [121], expected: true },
      { name: "negative", input: [-121], expected: false },
      { name: "odd-length palindrome", input: [12321], expected: true },
      { name: "ordinary non-palindrome", input: [123], expected: false },
      { name: "two equal digits", input: [11], expected: true },
    ],
    edgeCases: [
      { name: "trailing zero", input: [10], expected: false },
      { name: "zero", input: [0], expected: true },
      { name: "even digits", input: [1221], expected: true },
      { name: "single digit", input: [7], expected: true },
      { name: "large non-palindrome", input: [2147483647], expected: false },
    ],
  },
};
DsaSolutions.register(s);

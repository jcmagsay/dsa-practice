import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 20,
  slug: "valid-parentheses",
  title: "Valid Parentheses",
  difficulty: "easy",
  url: "https://leetcode.com/problems/valid-parentheses/",
  solve,
  tests: {
    obvious: [
      { name: "nested pairs", input: ["([]){}"], expected: true },
      { name: "crossing pairs", input: ["([)]"], expected: false },
      { name: "adjacent pairs", input: ["()[]{}"], expected: true },
      { name: "mixed nested pair", input: ["{[]}"], expected: true },
      { name: "repeated nesting", input: ["((()))"], expected: true },
    ],
    edgeCases: [
      { name: "empty", input: [""], expected: true },
      { name: "unmatched closer", input: ["]"], expected: false },
      { name: "unmatched opener", input: ["(("], expected: false },
      { name: "odd-length partial nesting", input: ["(()"], expected: false },
      {
        name: "correct symbols close in wrong order",
        input: ["{[}]"],
        expected: false,
      },
    ],
  },
};
DsaSolutions.register(s);

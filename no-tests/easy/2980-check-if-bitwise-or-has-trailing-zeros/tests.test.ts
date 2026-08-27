import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2980,
  slug: "check-if-bitwise-or-has-trailing-zeros",
  title: "Check if Bitwise OR Has Trailing Zeros",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

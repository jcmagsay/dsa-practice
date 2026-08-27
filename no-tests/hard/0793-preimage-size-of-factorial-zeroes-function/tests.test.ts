import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 793,
  slug: "preimage-size-of-factorial-zeroes-function",
  title: "Preimage Size of Factorial Zeroes Function",
  difficulty: "hard",
  url: "https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

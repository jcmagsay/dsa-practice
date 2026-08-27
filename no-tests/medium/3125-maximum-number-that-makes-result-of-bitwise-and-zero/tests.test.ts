import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3125,
  slug: "maximum-number-that-makes-result-of-bitwise-and-zero",
  title: "Maximum Number That Makes Result of Bitwise AND Zero",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

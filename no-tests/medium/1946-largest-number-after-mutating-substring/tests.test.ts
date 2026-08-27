import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1946,
  slug: "largest-number-after-mutating-substring",
  title: "Largest Number After Mutating Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-number-after-mutating-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

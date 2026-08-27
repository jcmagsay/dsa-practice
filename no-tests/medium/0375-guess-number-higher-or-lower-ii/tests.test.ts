import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 375,
  slug: "guess-number-higher-or-lower-ii",
  title: "Guess Number Higher or Lower II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/guess-number-higher-or-lower-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

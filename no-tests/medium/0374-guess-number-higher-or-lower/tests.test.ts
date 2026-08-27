import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 374,
  slug: "guess-number-higher-or-lower",
  title: "Guess Number Higher or Lower",
  difficulty: "medium",
  url: "https://leetcode.com/problems/guess-number-higher-or-lower/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 487,
  slug: "max-consecutive-ones-ii",
  title: "Max Consecutive Ones II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-consecutive-ones-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

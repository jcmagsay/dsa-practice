import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 485,
  slug: "max-consecutive-ones",
  title: "Max Consecutive Ones",
  difficulty: "easy",
  url: "https://leetcode.com/problems/max-consecutive-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

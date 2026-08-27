import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 967,
  slug: "numbers-with-same-consecutive-differences",
  title: "Numbers With Same Consecutive Differences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/numbers-with-same-consecutive-differences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

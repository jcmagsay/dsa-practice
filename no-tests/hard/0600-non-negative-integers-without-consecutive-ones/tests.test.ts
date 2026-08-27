import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 600,
  slug: "non-negative-integers-without-consecutive-ones",
  title: "Non-negative Integers without Consecutive Ones",
  difficulty: "hard",
  url: "https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

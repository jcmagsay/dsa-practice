import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1004,
  slug: "max-consecutive-ones-iii",
  title: "Max Consecutive Ones III",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3462,
  slug: "maximum-sum-with-at-most-k-elements",
  title: "Maximum Sum With at Most K Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

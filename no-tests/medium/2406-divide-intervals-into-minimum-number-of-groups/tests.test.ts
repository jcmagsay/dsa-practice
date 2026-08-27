import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2406,
  slug: "divide-intervals-into-minimum-number-of-groups",
  title: "Divide Intervals Into Minimum Number of Groups",
  difficulty: "medium",
  url: "https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

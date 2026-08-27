import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1733,
  slug: "minimum-number-of-people-to-teach",
  title: "Minimum Number of People to Teach",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-people-to-teach/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3433,
  slug: "count-mentions-per-user",
  title: "Count Mentions Per User",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-mentions-per-user/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

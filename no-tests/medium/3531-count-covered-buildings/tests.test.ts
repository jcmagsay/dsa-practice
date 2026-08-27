import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3531,
  slug: "count-covered-buildings",
  title: "Count Covered Buildings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-covered-buildings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

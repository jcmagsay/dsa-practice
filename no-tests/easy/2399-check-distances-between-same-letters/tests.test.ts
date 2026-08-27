import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2399,
  slug: "check-distances-between-same-letters",
  title: "Check Distances Between Same Letters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-distances-between-same-letters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

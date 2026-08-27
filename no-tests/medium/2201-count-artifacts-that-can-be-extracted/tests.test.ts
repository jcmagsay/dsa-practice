import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2201,
  slug: "count-artifacts-that-can-be-extracted",
  title: "Count Artifacts That Can Be Extracted",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-artifacts-that-can-be-extracted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

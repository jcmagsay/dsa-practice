import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 324,
  slug: "wiggle-sort-ii",
  title: "Wiggle Sort II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/wiggle-sort-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

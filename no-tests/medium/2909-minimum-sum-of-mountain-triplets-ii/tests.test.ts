import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2909,
  slug: "minimum-sum-of-mountain-triplets-ii",
  title: "Minimum Sum of Mountain Triplets II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

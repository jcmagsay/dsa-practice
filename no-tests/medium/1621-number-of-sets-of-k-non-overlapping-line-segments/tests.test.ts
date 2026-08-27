import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1621,
  slug: "number-of-sets-of-k-non-overlapping-line-segments",
  title: "Number of Sets of K Non-Overlapping Line Segments",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

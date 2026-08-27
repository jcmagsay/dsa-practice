import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2152,
  slug: "minimum-number-of-lines-to-cover-points",
  title: "Minimum Number of Lines to Cover Points",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

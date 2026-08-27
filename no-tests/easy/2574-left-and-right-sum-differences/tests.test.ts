import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2574,
  slug: "left-and-right-sum-differences",
  title: "Left and Right Sum Differences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/left-and-right-sum-differences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

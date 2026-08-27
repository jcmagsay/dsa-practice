import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1679,
  slug: "max-number-of-k-sum-pairs",
  title: "Max Number of K-Sum Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-number-of-k-sum-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

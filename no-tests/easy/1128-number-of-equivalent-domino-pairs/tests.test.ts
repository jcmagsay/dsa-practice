import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1128,
  slug: "number-of-equivalent-domino-pairs",
  title: "Number of Equivalent Domino Pairs",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-equivalent-domino-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2748,
  slug: "number-of-beautiful-pairs",
  title: "Number of Beautiful Pairs",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-beautiful-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

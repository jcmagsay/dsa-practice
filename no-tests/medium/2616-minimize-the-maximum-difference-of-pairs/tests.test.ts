import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2616,
  slug: "minimize-the-maximum-difference-of-pairs",
  title: "Minimize the Maximum Difference of Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

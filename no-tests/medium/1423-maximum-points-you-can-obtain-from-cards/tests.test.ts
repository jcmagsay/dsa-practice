import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1423,
  slug: "maximum-points-you-can-obtain-from-cards",
  title: "Maximum Points You Can Obtain from Cards",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

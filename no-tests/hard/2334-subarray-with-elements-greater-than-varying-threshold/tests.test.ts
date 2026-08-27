import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2334,
  slug: "subarray-with-elements-greater-than-varying-threshold",
  title: "Subarray With Elements Greater Than Varying Threshold",
  difficulty: "hard",
  url: "https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

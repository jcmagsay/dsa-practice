import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3119,
  slug: "maximum-number-of-potholes-that-can-be-fixed",
  title: "Maximum Number of Potholes That Can Be Fixed",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

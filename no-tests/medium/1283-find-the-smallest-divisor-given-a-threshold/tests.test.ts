import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1283,
  slug: "find-the-smallest-divisor-given-a-threshold",
  title: "Find the Smallest Divisor Given a Threshold",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

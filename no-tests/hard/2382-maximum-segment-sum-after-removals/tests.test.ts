import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2382,
  slug: "maximum-segment-sum-after-removals",
  title: "Maximum Segment Sum After Removals",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-segment-sum-after-removals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

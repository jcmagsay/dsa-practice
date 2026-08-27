import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 852,
  slug: "peak-index-in-a-mountain-array",
  title: "Peak Index in a Mountain Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

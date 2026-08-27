import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1846,
  slug: "maximum-element-after-decreasing-and-rearranging",
  title: "Maximum Element After Decreasing and Rearranging",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

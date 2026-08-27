import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 215,
  slug: "kth-largest-element-in-an-array",
  title: "Kth Largest Element in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

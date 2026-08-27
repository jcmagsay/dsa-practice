import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1985,
  slug: "find-the-kth-largest-integer-in-the-array",
  title: "Find the Kth Largest Integer in the Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

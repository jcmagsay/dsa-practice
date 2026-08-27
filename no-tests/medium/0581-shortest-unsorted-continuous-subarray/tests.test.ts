import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 581,
  slug: "shortest-unsorted-continuous-subarray",
  title: "Shortest Unsorted Continuous Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

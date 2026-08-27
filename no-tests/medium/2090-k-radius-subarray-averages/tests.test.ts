import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2090,
  slug: "k-radius-subarray-averages",
  title: "K Radius Subarray Averages",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-radius-subarray-averages/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

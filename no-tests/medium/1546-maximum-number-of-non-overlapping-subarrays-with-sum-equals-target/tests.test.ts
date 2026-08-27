import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1546,
  slug: "maximum-number-of-non-overlapping-subarrays-with-sum-equals-target",
  title: "Maximum Number of Non-Overlapping Subarrays With Sum Equals Target",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

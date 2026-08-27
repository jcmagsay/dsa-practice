import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1248,
  slug: "count-number-of-nice-subarrays",
  title: "Count Number of Nice Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-nice-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

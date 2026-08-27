import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2845,
  slug: "count-of-interesting-subarrays",
  title: "Count of Interesting Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-of-interesting-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

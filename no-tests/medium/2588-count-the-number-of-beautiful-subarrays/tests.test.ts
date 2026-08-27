import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2588,
  slug: "count-the-number-of-beautiful-subarrays",
  title: "Count the Number of Beautiful Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

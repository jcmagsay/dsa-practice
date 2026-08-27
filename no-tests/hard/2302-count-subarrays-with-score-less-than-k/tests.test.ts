import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2302,
  slug: "count-subarrays-with-score-less-than-k",
  title: "Count Subarrays With Score Less Than K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-subarrays-with-score-less-than-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

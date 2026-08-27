import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2464,
  slug: "minimum-subarrays-in-a-valid-split",
  title: "Minimum Subarrays in a Valid Split",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

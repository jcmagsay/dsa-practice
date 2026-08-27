import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3392,
  slug: "count-subarrays-of-length-three-with-a-condition",
  title: "Count Subarrays of Length Three With a Condition",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

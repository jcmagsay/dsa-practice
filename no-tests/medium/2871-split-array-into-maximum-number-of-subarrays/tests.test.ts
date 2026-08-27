import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2871,
  slug: "split-array-into-maximum-number-of-subarrays",
  title: "Split Array Into Maximum Number of Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

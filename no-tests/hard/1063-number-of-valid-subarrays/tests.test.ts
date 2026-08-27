import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1063,
  slug: "number-of-valid-subarrays",
  title: "Number of Valid Subarrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-valid-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

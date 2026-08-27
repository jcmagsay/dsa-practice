import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1764,
  slug: "form-array-by-concatenating-subarrays-of-another-array",
  title: "Form Array by Concatenating Subarrays of Another Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

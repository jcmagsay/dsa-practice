import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2913,
  slug: "subarrays-distinct-element-sum-of-squares-i",
  title: "Subarrays Distinct Element Sum of Squares I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

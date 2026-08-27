import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1781,
  slug: "sum-of-beauty-of-all-substrings",
  title: "Sum of Beauty of All Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2236,
  slug: "root-equals-sum-of-children",
  title: "Root Equals Sum of Children",
  difficulty: "easy",
  url: "https://leetcode.com/problems/root-equals-sum-of-children/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

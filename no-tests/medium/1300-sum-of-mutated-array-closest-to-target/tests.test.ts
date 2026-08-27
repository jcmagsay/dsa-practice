import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1300,
  slug: "sum-of-mutated-array-closest-to-target",
  title: "Sum of Mutated Array Closest to Target",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

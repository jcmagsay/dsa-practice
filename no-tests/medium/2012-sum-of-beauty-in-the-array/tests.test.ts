import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2012,
  slug: "sum-of-beauty-in-the-array",
  title: "Sum of Beauty in the Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-beauty-in-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

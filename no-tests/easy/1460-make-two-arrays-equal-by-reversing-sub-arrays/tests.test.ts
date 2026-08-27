import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1460,
  slug: "make-two-arrays-equal-by-reversing-sub-arrays",
  title: "Make Two Arrays Equal by Reversing Sub-arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/make-two-arrays-equal-by-reversing-sub-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

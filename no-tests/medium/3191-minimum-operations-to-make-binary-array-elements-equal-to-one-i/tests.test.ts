import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3191,
  slug: "minimum-operations-to-make-binary-array-elements-equal-to-one-i",
  title: "Minimum Operations to Make Binary Array Elements Equal to One I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

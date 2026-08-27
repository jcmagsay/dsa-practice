import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1074,
  slug: "number-of-submatrices-that-sum-to-target",
  title: "Number of Submatrices That Sum to Target",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

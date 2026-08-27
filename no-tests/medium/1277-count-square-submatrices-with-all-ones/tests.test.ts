import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1277,
  slug: "count-square-submatrices-with-all-ones",
  title: "Count Square Submatrices with All Ones",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2536,
  slug: "increment-submatrices-by-one",
  title: "Increment Submatrices by One",
  difficulty: "medium",
  url: "https://leetcode.com/problems/increment-submatrices-by-one/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1524,
  slug: "number-of-sub-arrays-with-odd-sum",
  title: "Number of Sub-arrays With Odd Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

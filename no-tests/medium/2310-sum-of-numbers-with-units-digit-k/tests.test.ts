import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2310,
  slug: "sum-of-numbers-with-units-digit-k",
  title: "Sum of Numbers With Units Digit K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

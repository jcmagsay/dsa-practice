import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2427,
  slug: "number-of-common-factors",
  title: "Number of Common Factors",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-common-factors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

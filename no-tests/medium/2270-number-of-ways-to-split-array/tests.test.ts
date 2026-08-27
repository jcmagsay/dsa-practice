import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2270,
  slug: "number-of-ways-to-split-array",
  title: "Number of Ways to Split Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-split-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

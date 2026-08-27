import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2782,
  slug: "number-of-unique-categories",
  title: "Number of Unique Categories",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-unique-categories/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3075,
  slug: "maximize-happiness-of-selected-children",
  title: "Maximize Happiness of Selected Children",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-happiness-of-selected-children/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

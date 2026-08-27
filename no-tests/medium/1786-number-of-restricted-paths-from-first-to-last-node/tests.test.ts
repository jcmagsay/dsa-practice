import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1786,
  slug: "number-of-restricted-paths-from-first-to-last-node",
  title: "Number of Restricted Paths From First to Last Node",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

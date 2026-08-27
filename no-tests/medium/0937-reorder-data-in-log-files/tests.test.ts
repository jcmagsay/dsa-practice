import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 937,
  slug: "reorder-data-in-log-files",
  title: "Reorder Data in Log Files",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reorder-data-in-log-files/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

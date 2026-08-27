import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3394,
  slug: "check-if-grid-can-be-cut-into-sections",
  title: "Check if Grid can be Cut into Sections",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3030,
  slug: "find-the-grid-of-region-average",
  title: "Find the Grid of Region Average",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-grid-of-region-average/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

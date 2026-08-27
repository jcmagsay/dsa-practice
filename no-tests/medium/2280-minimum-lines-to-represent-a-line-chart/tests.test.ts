import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2280,
  slug: "minimum-lines-to-represent-a-line-chart",
  title: "Minimum Lines to Represent a Line Chart",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2371,
  slug: "minimize-maximum-value-in-a-grid",
  title: "Minimize Maximum Value in a Grid",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimize-maximum-value-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

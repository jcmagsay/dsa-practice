import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1254,
  slug: "number-of-closed-islands",
  title: "Number of Closed Islands",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-closed-islands/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

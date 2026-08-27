import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1428,
  slug: "leftmost-column-with-at-least-a-one",
  title: "Leftmost Column with at Least a One",
  difficulty: "medium",
  url: "https://leetcode.com/problems/leftmost-column-with-at-least-a-one/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

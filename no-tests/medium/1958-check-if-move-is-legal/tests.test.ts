import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1958,
  slug: "check-if-move-is-legal",
  title: "Check if Move is Legal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-move-is-legal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

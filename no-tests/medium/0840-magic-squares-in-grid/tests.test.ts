import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 840,
  slug: "magic-squares-in-grid",
  title: "Magic Squares In Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/magic-squares-in-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

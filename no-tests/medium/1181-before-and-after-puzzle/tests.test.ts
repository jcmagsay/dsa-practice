import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1181,
  slug: "before-and-after-puzzle",
  title: "Before and After Puzzle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/before-and-after-puzzle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1036,
  slug: "escape-a-large-maze",
  title: "Escape a Large Maze",
  difficulty: "hard",
  url: "https://leetcode.com/problems/escape-a-large-maze/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

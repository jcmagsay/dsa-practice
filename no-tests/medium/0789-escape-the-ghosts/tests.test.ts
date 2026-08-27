import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 789,
  slug: "escape-the-ghosts",
  title: "Escape The Ghosts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/escape-the-ghosts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

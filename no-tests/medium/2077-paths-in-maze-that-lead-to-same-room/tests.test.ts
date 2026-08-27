import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2077,
  slug: "paths-in-maze-that-lead-to-same-room",
  title: "Paths in Maze That Lead to Same Room",
  difficulty: "medium",
  url: "https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

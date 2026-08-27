import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 821,
  slug: "shortest-distance-to-a-character",
  title: "Shortest Distance to a Character",
  difficulty: "easy",
  url: "https://leetcode.com/problems/shortest-distance-to-a-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
